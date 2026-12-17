(() => {
  "use strict";
  const SUPABASE_URL="https://odlxbzwnpveywmzbjvnr.supabase.co";
  const KEY="sb_publishable_3Oodmw05BdSeplT-2WDtmw_6esyGk_y";
  const API=SUPABASE_URL+"/functions/v1/yovect-link-api";
  const title=document.getElementById("redirectTitle");
  const message=document.getElementById("redirectMessage");
  const loader=document.getElementById("redirectLoader");
  const manual=document.getElementById("manualContinue");
  const lang=(navigator.language||"ar").startsWith("ar")?"ar":"en";
  const slug=new URLSearchParams(location.search).get("slug")||"";
  const set=(a,b)=>{title.textContent=a;message.textContent=b;loader.classList.add("hidden");};
  const bad=lang==="ar"?"تعذر فتح الرابط":"This link could not be opened";
  if(!/^[A-Za-z0-9_-]{4,32}$/.test(slug)){set(bad,lang==="ar"?"الرابط غير صالح.":"The short link is invalid.");return;}
  fetch(API+"?action=resolve&slug="+encodeURIComponent(slug),{headers:{apikey:KEY},cache:"no-store"})
    .then(async response=>{const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||bad);return data;})
    .then(data=>{
      let target;try{target=new URL(data.destination_url);}catch{throw new Error(bad);}
      if(!["https:","http:"].includes(target.protocol))throw new Error(bad);
      set(lang==="ar"?"تم التحقق من الرابط":"Link verified",lang==="ar"?"سيتم تحويلك الآن إلى الوجهة المطلوبة.":"Redirecting you to the destination.");
      manual.href=target.href;manual.classList.remove("hidden");
      setTimeout(()=>location.replace(target.href),550);
    })
    .catch(error=>set(bad,error.message|| (lang==="ar"?"قد يكون الرابط غير موجود أو منتهي الصلاحية.":"The link may be missing or expired.")));
})();