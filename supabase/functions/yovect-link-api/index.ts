import "jsr:@supabase/functions-js/edge-runtime.d.ts";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "https://odlxbzwnpveywmzbjvnr.supabase.co";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_SECRET_KEY") ?? "";
const ALLOWED_ORIGIN = "https://yovect-link-goo26.vercel.app";
const ALLOWED_ORIGINS = new Set([ALLOWED_ORIGIN,"https://yovect-link-platform.vercel.app","https://yovect-link-platform-goo26.vercel.app","https://yovect-link-platform-git-main-goo26.vercel.app"]);
const corsFor = (origin:string|null) => ({"Access-Control-Allow-Origin":origin && ALLOWED_ORIGINS.has(origin) ? origin : ALLOWED_ORIGIN,"Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info, x-supabase-api-version, x-supabase-auth-token","Access-Control-Allow-Methods":"GET, POST, PATCH, DELETE, OPTIONS","Vary":"Origin"});
const json=(body:unknown,status=200,origin:string|null=ALLOWED_ORIGIN)=>new Response(JSON.stringify(body),{status,headers:{...corsFor(origin),"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
const dbHeaders=()=>({apikey:SERVICE_KEY,Authorization:`Bearer ${SERVICE_KEY}`,"Content-Type":"application/json"});
async function db(path:string,init:RequestInit={}){const res=await fetch(`${SUPABASE_URL}/rest/v1/${path}`,{...init,headers:{...dbHeaders(),...(init.headers??{})}});const raw=await res.text();if(!res.ok)throw new Error(`Database error ${res.status}: ${raw.slice(0,200)}`);return raw?JSON.parse(raw):null;}
async function authenticatedUser(req:Request){const token=(req.headers.get("authorization")??"").replace(/^Bearer\s+/i,"");if(!token||!SERVICE_KEY)return null;const res=await fetch(`${SUPABASE_URL}/auth/v1/user`,{headers:{apikey:SERVICE_KEY,Authorization:`Bearer ${token}`}});if(!res.ok)return null;return await res.json();}
function validDestination(value:unknown){if(typeof value!=="string"||value.length>2048)return false;try{const u=new URL(value);if(!["http:","https:"].includes(u.protocol)||u.username||u.password)return false;const host=u.hostname.toLowerCase();if(host==="localhost"||host.endsWith(".localhost")||host==="127.0.0.1"||host==="::1"||host.startsWith("10.")||host.startsWith("192.168.")||host.startsWith("169.254.")||/^172\.(1[6-9]|2\d|3[01])\./.test(host))return false;return true;}catch{return false;}}
Deno.serve(async(req:Request)=>{
 const origin=req.headers.get("origin");
 const send=(body:unknown,status=200)=>json(body,status,origin);
 if(req.method==="OPTIONS")return new Response("ok",{headers:corsFor(origin)});
 if(origin&&!ALLOWED_ORIGINS.has(origin))return send({error:"Origin not allowed"},403);
 if(!SERVICE_KEY)return send({error:"Server configuration is incomplete"},503);
 const url=new URL(req.url);
 try{
  if(req.method==="GET"&&url.searchParams.get("action")==="resolve"){
   const slug=url.searchParams.get("slug")??"";if(!/^[A-Za-z0-9_-]{4,32}$/.test(slug))return send({error:"الرابط غير صالح"},400);
   const rows=await db(`yovect_link_short_links?select=id,slug,destination_url,is_active,expires_at&slug=eq.${encodeURIComponent(slug)}&limit=1`);const link=rows?.[0];
   if(!link||!link.is_active||(link.expires_at&&new Date(link.expires_at).getTime()<Date.now()))return send({error:"الرابط غير موجود أو انتهت صلاحيته"},404);
   const ua=req.headers.get("user-agent")??"";const device=/tablet|ipad/i.test(ua)?"tablet":/mobile|android|iphone/i.test(ua)?"mobile":ua?"desktop":"unknown";
   const ref=req.headers.get("referer")??"";let refHost:string|null=null;try{refHost=ref?new URL(ref).hostname.slice(0,180):null;}catch{}
   await db("yovect_link_visit_events",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({short_link_id:link.id,device_type:device,referrer_host:refHost,is_verified:false,event_key:crypto.randomUUID()})});
   return send({slug:link.slug,destination_url:link.destination_url,ad_status:"not_configured"});
  }
  const user=await authenticatedUser(req);if(!user?.id)return send({error:"يلزم تسجيل الدخول أولًا"},401);
  if(req.method==="GET"&&url.searchParams.get("action")==="analytics"){
   const owned=await db(`yovect_link_short_links?select=id&user_id=eq.${user.id}&limit=5000`);
   const ids=(owned??[]).map((x:any)=>x.id).filter((x:string)=>/^[0-9a-f-]{36}$/i.test(x));
   if(!ids.length)return send({total_visits:0,visits_7d:0,verified_sample:0,links_count:0,days:Array.from({length:7},(_,i)=>({date:new Date(Date.now()-(6-i)*86400000).toISOString().slice(0,10),visits:0})),sample_truncated:false});
   const filter=ids.join(",");
   const since=new Date(Date.now()-6*86400000).toISOString();
   const q=`yovect_link_visit_events?select=visited_at,is_verified&short_link_id=in.(${filter})&order=visited_at.desc&limit=10000`;
   const res=await fetch(`${SUPABASE_URL}/rest/v1/${q}`,{headers:{...dbHeaders(),Prefer:"count=exact",Range:"0-9999"}});
   const raw=await res.text();if(!res.ok)throw new Error(`Analytics query failed ${res.status}: ${raw.slice(0,160)}`);
   const events=raw?JSON.parse(raw):[];const range=res.headers.get("content-range")??"*/0";const total=Number(range.split("/")[1]??events.length)||0;
   const days=Array.from({length:7},(_,i)=>({date:new Date(Date.now()-(6-i)*86400000).toISOString().slice(0,10),visits:0}));
   for(const event of events){const d=String(event.visited_at??"").slice(0,10);const bucket=days.find((x:any)=>x.date===d);if(bucket)bucket.visits++;}
   return send({total_visits:total,visits_7d:days.reduce((n:number,x:any)=>n+x.visits,0),verified_sample:events.filter((x:any)=>x.is_verified).length,links_count:ids.length,days,sample_truncated:total>events.length,verification_note:"Raw link opens only; not proof of qualified ad views or earnings."});
  }
  if(req.method==="GET"&&url.searchParams.get("action")==="link-analytics"){
   const linkId=url.searchParams.get("link_id")??"";
   if(!/^[0-9a-f-]{36}$/i.test(linkId))return send({error:"معرّف الرابط غير صالح"},400);
   const owned=await db("yovect_link_short_links?select=id,slug,title&user_id=eq."+encodeURIComponent(user.id)+"&id=eq."+linkId+"&limit=1");
   const link=owned?.[0];
   if(!link)return send({error:"الرابط غير موجود"},404);
   const query="yovect_link_visit_events?select=visited_at,is_verified,device_type,referrer_host,country_code&short_link_id=eq."+linkId+"&order=visited_at.desc&limit=10000";
   const response=await fetch(SUPABASE_URL+"/rest/v1/"+query,{headers:{...dbHeaders(),Prefer:"count=exact",Range:"0-9999"}});
   const raw=await response.text();
   if(!response.ok)throw new Error("Link analytics query failed "+response.status+": "+raw.slice(0,160));
   const events=raw?JSON.parse(raw):[];
   const range=response.headers.get("content-range")??"*/0";
   const total=Number(range.split("/")[1]??events.length)||0;
   const days=Array.from({length:7},(_,i)=>({date:new Date(Date.now()-(6-i)*86400000).toISOString().slice(0,10),visits:0}));
   for(const event of events){const day=String(event.visited_at??"").slice(0,10);const bucket=days.find((item:any)=>item.date===day);if(bucket)bucket.visits++;}
   const group=(key:string)=>{
    const counts=new Map<string,number>();
    for(const event of events){const value=String(event[key]??"").trim();if(value)counts.set(value,(counts.get(value)??0)+1);}
    return [...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([label,count])=>({label,count}));
   };
   return send({
    link,total_visits:total,visits_7d:days.reduce((sum:number,item:any)=>sum+item.visits,0),
    verified_sample:events.filter((event:any)=>event.is_verified).length,
    days,devices:group("device_type"),referrers:group("referrer_host"),countries:group("country_code"),
    sample_truncated:total>events.length,
    verification_note:"Recorded raw link opens only; not proof of qualified ad views or earnings."
   });
  }
  if(req.method==="GET"&&url.searchParams.get("action")==="list"){const rows=await db(`yovect_link_short_links?select=id,slug,destination_url,title,is_active,expires_at,created_at&user_id=eq.${user.id}&order=created_at.desc&limit=200`);return send({links:rows??[]});}
  if(req.method==="POST"){
   const body=await req.json().catch(()=>({}));
   if(body.action!=="create"||!validDestination(body.destination_url))return send({error:"أدخل رابطًا صحيحًا يبدأ بـ https:// أو http://"},400);
   const title=typeof body.title==="string"?body.title.trim().slice(0,120):null;
   if(body.slug!==undefined&&body.slug!==null&&body.slug!==""&&(typeof body.slug!=="string"||!/^[A-Za-z0-9_-]{4,32}$/.test(body.slug)))return send({error:"الاسم المختصر غير صالح"},400);
   const slug=typeof body.slug==="string"&&body.slug?body.slug:crypto.randomUUID().replaceAll("-","").slice(0,8);
   let expires_at:null|string=null;
   if(body.expires_at!==undefined&&body.expires_at!==null&&body.expires_at!==""){
    const expiry=Date.parse(String(body.expires_at));
    if(!Number.isFinite(expiry)||expiry<=Date.now())return send({error:"تاريخ انتهاء الرابط غير صالح"},400);
    expires_at=new Date(expiry).toISOString();
   }
   const rows=await db("yovect_link_short_links",{method:"POST",headers:{Prefer:"return=representation"},body:JSON.stringify({user_id:user.id,slug,destination_url:body.destination_url,title,expires_at})});
   return send({link:rows?.[0]??null},201);
  }
  if(req.method==="PATCH"){
   const linkId=url.searchParams.get("id")??"";
   if(!/^[0-9a-f-]{36}$/i.test(linkId))return send({error:"معرّف غير صالح"},400);
   const body=await req.json().catch(()=>({}));
   const update:any={};
   if(typeof body.is_active==="boolean")update.is_active=body.is_active;
   if(typeof body.title==="string"||body.title===null)update.title=typeof body.title==="string"?body.title.trim().slice(0,120):null;
   if(Object.prototype.hasOwnProperty.call(body,"expires_at")){
    if(body.expires_at===null||body.expires_at==="")update.expires_at=null;
    else{
     const expiry=Date.parse(String(body.expires_at));
     if(!Number.isFinite(expiry)||expiry<=Date.now())return send({error:"تاريخ انتهاء الرابط غير صالح"},400);
     update.expires_at=new Date(expiry).toISOString();
    }
   }
   if(!Object.keys(update).length)return send({error:"لا توجد تغييرات صالحة"},400);
   update.updated_at=new Date().toISOString();
   const rows=await db(`yovect_link_short_links?id=eq.${linkId}&user_id=eq.${user.id}`,{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify(update)});
   return send({success:true,link:rows?.[0]??null});
  }
  if(req.method==="DELETE"){const linkId=url.searchParams.get("id")??"";if(!/^[0-9a-f-]{36}$/i.test(linkId))return send({error:"معرّف غير صالح"},400);await db(`yovect_link_short_links?id=eq.${linkId}&user_id=eq.${user.id}`,{method:"DELETE",headers:{Prefer:"return=minimal"}});return send({success:true});}
  return send({error:"المسار غير مدعوم"},404);
 }catch(error){console.error("yovect-link-api",String(error).slice(0,300));return send({error:"حدث خطأ مؤقت. حاول مرة أخرى."},500);}
});