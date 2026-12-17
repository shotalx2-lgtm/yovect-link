(() => {
  "use strict";
  const SUPABASE_URL = "https://odlxbzwnpveywmzbjvnr.supabase.co";
  const SUPABASE_KEY = "sb_publishable_3Oodmw05BdSeplT-2WDtmw_6esyGk_y";
  const API_URL = SUPABASE_URL + "/functions/v1/yovect-link-api";
  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const state = { supabase:null, session:null, user:null, demo:false, links:[], analytics:null, language:localStorage.getItem("yv_language") || "ar", theme:localStorage.getItem("yv_theme_v2") || "light", page:"overview", authMode:"login", passwordRecovery:false, editingLinkId:null, qrUrl:"", toastTimer:null };
  const dictionaries = {
    ar:{
      navFeatures:"المميزات",navHow:"كيف يعمل",navSecurity:"الأمان",login:"تسجيل الدخول",getStarted:"ابدأ الآن",heroTag:"منصة الروابط الذكية",heroTitle:"روابط أقصر.<br><em>نتائج أكبر.</em>",heroText:"حوّل روابطك الطويلة إلى روابط أنيقة، تابع الزيارات، وافهم أداء كل رابط من لوحة تحكم واحدة.",createFirst:"أنشئ أول رابط",discover:"اكتشف المميزات",noCard:"لا تحتاج بطاقة دفع",ownLinks:"روابطك تحت تحكمك",smartLink:"رابطك الذكي",liveTracking:"تسجيل الزيارات عند فتح الرابط",analytics:"تحليلات الزيارات",control:"تحكم كامل",yourLinks:"روابطك في مكان واحد",metricOne:"أنشئ رابطك المخصص",metricTwo:"شارك في أي مكان",metricThree:"تابع الأداء بوضوح",featuresTag:"كل ما تحتاجه",featuresTitle:"أدوات بسيطة.<em> تحكم أكبر.</em>",featuresText:"إدارة عملية للروابط، بدون تعقيد أو واجهات مزدحمة.",f1Title:"روابط قصيرة مخصصة",f1Text:"أنشئ رابطًا قصيرًا، واختر اسمًا سهل التذكر، وأدر روابطك من لوحة واحدة.",f2Title:"تحليلات واضحة",f2Text:"شاهد إجمالي الزيارات واتجاهها خلال آخر سبعة أيام.",f3Title:"رمز QR جاهز",f3Text:"أنشئ رمزًا بصريًا لكل رابط وشاركه أو احتفظ به.",f4Title:"إدارة سهلة وآمنة",f4Text:"تحكم في روابطك، انسخها أو احذفها، واحتفظ بحسابك محميًا.",howTag:"ابدأ في دقائق",howTitle:"من رابط طويل إلى <em>رابط ذكي.</em>",s1Title:"أنشئ حسابك",s1Text:"سجّل ببريدك الإلكتروني وأكّد حسابك.",s2Title:"أضف الرابط",s2Text:"الصق الرابط الأصلي واختر اسمًا مختصرًا.",s3Title:"شارك وتابع",s3Text:"انسخ الرابط وتابع الزيارات من لوحة التحكم.",securityTag:"الأمان أولًا",securityTitle:"بياناتك ليست<br><em>للعرض العام.</em>",securityText:"كل مستخدم يرى روابطه وبياناته فقط من خلال صلاحيات قاعدة البيانات. مفاتيح الإدارة لا توضع داخل المتصفح.",sec1:"جلسات تسجيل دخول آمنة",sec2:"صلاحيات RLS على قاعدة البيانات",sec3:"اتصال مشفر عبر HTTPS",ctaTag:"ابدأ الآن",ctaTitle:"اجعل كل رابط <em>يعمل بذكاء.</em>",ctaText:"أنشئ حسابك وابدأ بتنظيم روابطك.",workspace:"مساحة العمل",overview:"نظرة عامة",myLinks:"روابطي",account:"الحساب",earnings:"الأرباح والسحب",settings:"الإعدادات",logout:"تسجيل الخروج",needHelp:"تحتاج مساعدة؟",helpText:"تواصل معنا عند مواجهة مشكلة.",welcome:"أهلًا بك في YOVECT LINK",welcomeTitle:"كل روابطك، في مكان واحد.",welcomeText:"أنشئ رابطًا جديدًا أو راجع أداء روابطك الحالية.",newLink:"إنشاء رابط جديد +",totalLinks:"إجمالي الروابط",yourLinksCount:"روابطك المنشأة",totalVisits:"إجمالي الزيارات",allTimeOpens:"مرات فتح الروابط المسجلة",visitsWeek:"زيارات آخر 7 أيام",recentActivity:"النشاط الأخير",accountStatus:"حالة الحساب",active:"نشط",verifiedSession:"جلسة موثقة",activityTitle:"نشاط الزيارات",activitySub:"حركة الزيارات خلال آخر أسبوع",quickActions:"إجراءات سريعة",quickSub:"اختصارات لإدارة روابطك",createShort:"إنشاء رابط قصير",manageLinks:"إدارة الروابط",viewReports:"عرض التقارير",recentLinks:"أحدث الروابط",recentLinksSub:"آخر الروابط التي أنشأتها",viewAll:"عرض الكل ←",noLinks:"لا توجد روابط بعد. أنشئ أول رابط لك.",manageSub:"أنشئ روابطك القصيرة ونظّمها وتابعها.",searchLinks:"ابحث في روابطك...",analyticsSub:"إحصاءات الزيارات المسجلة لروابطك.",managedLinks:"الروابط المُدارة",ownedLinks:"روابط مرتبطة بحسابك",rawVisits:"فتح الروابط المسجل",weeklyTrend:"اتجاه الزيارات الأسبوعي",weeklyTrendSub:"عدد مرات فتح الروابط المسجلة يوميًا",analyticsNote:"هذه أرقام فتح الروابط كما سجلها الخادم، وليست مشاهدات إعلانية أو زيارات مؤهلة للدفع.",earningsSub:"متابعة الرصيد وطلبات السحب.",notActive:"غير مفعّل بعد",earningsNoticeTitle:"نظام تحقيق الأرباح لم يُفعّل بعد",earningsNotice:"لا يوجد مزوّد إعلانات أو تحقق من الزيارات المؤهلة متصل حاليًا؛ لذلك لن نعرض أرباحًا تقديرية أو نسمح بطلب سحب غير حقيقي. ستظهر بيانات الأرباح هنا بعد ربط مزوّد موثوق واعتماد آلية التحقق.",confirmedBalance:"الرصيد المؤكد",pendingBalance:"قيد المراجعة",paidOut:"إجمالي المدفوع",providerPending:"بانتظار تفعيل المصدر",payoutMethods:"طرق السحب المخطط لها",planned:"قيد التجهيز",payoutSub:"لن يتم حفظ بيانات دفع قبل تأمين مفاتيح التشفير وإجراءات التحقق.",settingsSub:"تحكم في تفضيلات الحساب والمظهر.",profileTitle:"الملف الشخصي",displayName:"الاسم الظاهر",emailAddress:"البريد الإلكتروني",saveChanges:"حفظ التغييرات",preferences:"التفضيلات",language:"لغة الواجهة",appearance:"المظهر",darkMode:"داكن",lightMode:"فاتح",systemMode:"تلقائي",privacyHint:"لا تضع كلمات مرور أو مفاتيح سرية في أي مكان داخل الموقع.",footerText:"إدارة روابطك بوضوح وأمان.",footerPrivacy:"سياسة الخصوصية",footerTerms:"شروط الاستخدام",footerContact:"تواصل معنا",footerRights:"جميع الحقوق محفوظة.",privacyPolicy:"سياسة الخصوصية",loginWelcome:"مرحبًا بعودتك",loginSubtitle:"سجّل الدخول لإدارة روابطك.",signup:"إنشاء حساب",signupWelcome:"ابدأ مع YOVECT LINK",signupSubtitle:"أنشئ حسابًا مجانيًا لتنظيم روابطك.",forgotPassword:"نسيت كلمة المرور؟",password:"كلمة المرور",confirmPassword:"تأكيد كلمة المرور الجديدة",authTerms:"باستخدامك للموقع، أنت توافق على شروط الاستخدام وسياسة الخصوصية.",destinationUrl:"الرابط الأصلي",linkTitle:"اسم الرابط (اختياري)",customSlug:"اسم مختصر مخصص (اختياري)",slugHint:"4 إلى 32 حرفًا إنجليزيًا أو رقمًا أو - أو _",expiry:"انتهاء صلاحية الرابط",neverExpires:"دون انتهاء",oneDay:"يوم واحد",sevenDays:"7 أيام",thirtyDays:"30 يومًا",ninetyDays:"90 يومًا",activeLink:"نشط",paused:"متوقف",pause:"إيقاف مؤقت",resume:"استئناف",createLink:"إنشاء الرابط",createSub:"ضع الرابط الأصلي واختر اسمًا مختصرًا.",qrTitle:"رمز QR للرابط",downloadQr:"تنزيل رمز QR",loading:"جارٍ التحميل...",copied:"تم نسخ الرابط",linkCreated:"تم إنشاء الرابط بنجاح",linkDeleted:"تم حذف الرابط",confirmDelete:"هل تريد حذف هذا الرابط؟ لا يمكن التراجع عن الحذف.",badUrl:"أدخل رابطًا صحيحًا يبدأ بـ https:// أو http://",badSlug:"الاسم المختصر يجب أن يحتوي على 4–32 حرفًا إنجليزيًا أو رقمًا أو - أو _",sessionExpired:"انتهت الجلسة. سجّل الدخول مرة أخرى.",networkError:"تعذر الاتصال بالخدمة. حاول مرة أخرى.",emailSent:"تم إرسال رسالة تأكيد إلى بريدك إذا كان التسجيل مسموحًا حاليًا. افحص الوارد والرسائل غير المرغوبة.",emailCheck:"تحقق من بريدك الإلكتروني لإكمال التسجيل.",invalidLogin:"تعذر تسجيل الدخول. تحقق من البريد وكلمة المرور.",passwordShort:"كلمة المرور يجب أن تكون 8 أحرف على الأقل.",resetSent:"إذا كان البريد مسجلًا، ستصلك تعليمات إعادة تعيين كلمة المرور.",profileSaved:"تم حفظ الاسم.",noData:"لا توجد بيانات زيارات بعد.",today:"اليوم",recent:"الأحدث",openLink:"فتح الرابط",copy:"نسخ",qr:"QR",delete:"حذف",pause:"إيقاف الرابط",resume:"تفعيل الرابط",pausedDone:"تم إيقاف الرابط",resumedDone:"تم تفعيل الرابط",expired:"منتهي الصلاحية",createdAt:"تاريخ الإنشاء",editLink:"تعديل الرابط",linkAnalytics:"تحليلات الرابط",totalOpens:"إجمالي مرات الفتح",lastSevenDays:"آخر 7 أيام",devices:"الأجهزة",referrers:"مصادر الزيارة",countries:"الدول",mobile:"هاتف",desktop:"كمبيوتر",tablet:"جهاز لوحي",unknown:"غير معروف",latestSample:"البيانات من أحدث 10,000 زيارة.",monthNames:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],weekDays:["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"],footerLoadingError:"تعذر تحميل بياناتك.",demoLabel:"نسخة تجريبية",demoWelcome:"أنت تستعرض بيانات تجريبية — لن تتغير بياناتك الحقيقية.",demoExit:"الخروج من التجربة",demoOnly:"هذه العملية تجريبية ولا تحفظ بيانات حقيقية."
    },
    en:{
      navFeatures:"Features",navHow:"How it works",navSecurity:"Security",login:"Log in",getStarted:"Get started",heroTag:"SMART LINK PLATFORM",heroTitle:"Shorter links.<br><em>Bigger results.</em>",heroText:"Turn long URLs into clean short links, track visits, and understand every link from one simple dashboard.",createFirst:"Create your first link",discover:"Explore features",noCard:"No payment card needed",ownLinks:"Your links, your control",smartLink:"Your smart link",liveTracking:"VISIT LOGGING",analytics:"Visit analytics",control:"Full control",yourLinks:"All links in one place",metricOne:"Create a custom link",metricTwo:"Share anywhere",metricThree:"Track performance clearly",featuresTag:"WHAT YOU NEED",featuresTitle:"Simple tools.<em> More control.</em>",featuresText:"Practical link management without clutter or complexity.",f1Title:"Custom short links",f1Text:"Create a short link, choose an easy-to-remember slug, and manage everything in one place.",f2Title:"Clear analytics",f2Text:"See total visits and the trend across the last seven days.",f3Title:"Ready-to-share QR",f3Text:"Generate a QR code for every link and save or share it.",f4Title:"Easy, secure management",f4Text:"Manage, copy or delete links while keeping your account protected.",howTag:"START IN MINUTES",howTitle:"From a long URL to a <em>smart link.</em>",s1Title:"Create an account",s1Text:"Sign up with your email and verify your account.",s2Title:"Add your link",s2Text:"Paste the destination and choose a short slug.",s3Title:"Share and track",s3Text:"Copy your link and follow visits from the dashboard.",securityTag:"SECURITY FIRST",securityTitle:"Your data isn't<br><em>public property.</em>",securityText:"Each user can access only their own links and data through database permissions. Admin keys never belong in the browser.",sec1:"Secure authentication sessions",sec2:"Database row-level security",sec3:"Encrypted HTTPS connection",ctaTag:"GET STARTED",ctaTitle:"Make every link <em>work smarter.</em>",ctaText:"Create an account and start organizing your links.",workspace:"WORKSPACE",overview:"Overview",myLinks:"My links",account:"ACCOUNT",earnings:"Earnings & payouts",settings:"Settings",logout:"Log out",needHelp:"Need help?",helpText:"Contact us if something goes wrong.",welcome:"WELCOME TO YOVECT LINK",welcomeTitle:"All your links. One place.",welcomeText:"Create a new link or review how your existing links perform.",newLink:"Create new link +",totalLinks:"Total links",yourLinksCount:"Links you've created",totalVisits:"Total visits",allTimeOpens:"Recorded link opens",visitsWeek:"Visits in 7 days",recentActivity:"Recent activity",accountStatus:"Account status",active:"Active",verifiedSession:"Authenticated session",activityTitle:"Visit activity",activitySub:"Link activity over the past week",quickActions:"Quick actions",quickSub:"Shortcuts to manage your links",createShort:"Create a short link",manageLinks:"Manage links",viewReports:"View reports",recentLinks:"Recent links",recentLinksSub:"The latest links you created",viewAll:"View all →",noLinks:"No links yet. Create your first link.",manageSub:"Create, organize and track your short links.",searchLinks:"Search your links...",analyticsSub:"Recorded visits for your links.",managedLinks:"Managed links",ownedLinks:"Links attached to your account",rawVisits:"Recorded link opens",weeklyTrend:"Weekly visit trend",weeklyTrendSub:"Recorded link opens per day",analyticsNote:"These are link opens recorded by the server, not ad views or payable qualified visits.",earningsSub:"Review your balance and payout requests.",notActive:"Not active yet",earningsNoticeTitle:"Monetization is not enabled yet",earningsNotice:"No advertising provider or qualified-visit verification is connected yet. We will not show estimated earnings or accept fake payout requests. Earnings will appear here once a trusted provider and verification flow are configured.",confirmedBalance:"Confirmed balance",pendingBalance:"Under review",paidOut:"Total paid",providerPending:"Waiting for provider setup",payoutMethods:"Planned payout methods",planned:"In preparation",payoutSub:"Payment details will not be stored until encryption keys and verification controls are in place.",settingsSub:"Manage account preferences and appearance.",profileTitle:"Profile",displayName:"Display name",emailAddress:"Email address",saveChanges:"Save changes",preferences:"Preferences",language:"Interface language",appearance:"Appearance",darkMode:"Dark",lightMode:"Light",systemMode:"System",privacyHint:"Never enter passwords or secret keys anywhere on this website.",footerText:"Manage links with clarity and security.",footerPrivacy:"Privacy policy",footerTerms:"Terms of use",footerContact:"Contact us",footerRights:"All rights reserved.",privacyPolicy:"Privacy policy",loginWelcome:"Welcome back",loginSubtitle:"Log in to manage your links.",signup:"Create account",signupWelcome:"Start with YOVECT LINK",signupSubtitle:"Create a free account to organize your links.",forgotPassword:"Forgot password?",password:"Password",confirmPassword:"Confirm new password",authTerms:"By using this website, you agree to the terms of use and privacy policy.",destinationUrl:"Destination URL",linkTitle:"Link title (optional)",customSlug:"Custom slug (optional)",slugHint:"4–32 English letters, numbers, - or _",expiry:"Link expiration",neverExpires:"Never expires",oneDay:"1 day",sevenDays:"7 days",thirtyDays:"30 days",ninetyDays:"90 days",activeLink:"Active",paused:"Paused",pause:"Pause",resume:"Resume",createLink:"Create link",createSub:"Add the destination URL and choose a short slug.",qrTitle:"Link QR code",downloadQr:"Download QR code",loading:"Loading...",copied:"Link copied",linkCreated:"Link created successfully",linkDeleted:"Link deleted",confirmDelete:"Delete this link? This cannot be undone.",badUrl:"Enter a valid URL beginning with https:// or http://",badSlug:"Slug must be 4–32 English letters, numbers, - or _",sessionExpired:"Your session expired. Please log in again.",networkError:"Could not connect to the service. Try again.",emailSent:"If signup is currently allowed, a confirmation email has been sent. Check your inbox and spam folder.",emailCheck:"Check your email to complete registration.",invalidLogin:"Unable to log in. Check your email and password.",passwordShort:"Password must be at least 8 characters.",resetSent:"If the email is registered, reset instructions will arrive shortly.",profileSaved:"Name saved.",noData:"No visit data yet.",today:"Today",recent:"Recent",openLink:"Open link",copy:"Copy",qr:"QR",delete:"Delete",pause:"Pause link",resume:"Activate link",pausedDone:"Link paused",resumedDone:"Link activated",expired:"Expired",createdAt:"Created",editLink:"Edit link",linkAnalytics:"Link analytics",totalOpens:"Total opens",lastSevenDays:"Last 7 days",devices:"Devices",referrers:"Referrers",countries:"Countries",mobile:"Mobile",desktop:"Desktop",tablet:"Tablet",unknown:"Unknown",latestSample:"Showing the latest 10,000 recorded opens.",monthNames:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],weekDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],footerLoadingError:"Could not load your data.",demoLabel:"DEMO MODE",demoWelcome:"Sample data only — your real data will not change.",demoExit:"Exit demo",demoOnly:"This is a simulation; no real data is saved."
    }
  };
  const t = key => (dictionaries[state.language] && dictionaries[state.language][key]) || dictionaries.en[key] || key;
  function applyLanguage(){
    document.documentElement.lang=state.language;document.documentElement.dir=state.language==="ar"?"rtl":"ltr";
    $$("[data-i18n]").forEach(el=>{const v=t(el.dataset.i18n);if(v.indexOf("<")>=0)el.innerHTML=v;else el.textContent=v;});
    $$("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
    $("#languageToggle").textContent=state.language==="ar"?"EN":"عربي";
    const dl=$("#dashLanguage");if(dl)dl.textContent=state.language==="ar"?"EN":"عربي";
    $("#settingsArabic")?.classList.toggle("active",state.language==="ar");
    $("#settingsEnglish")?.classList.toggle("active",state.language==="en");
    $("#settingsDark")?.classList.toggle("active",state.theme==="dark");
    $("#settingsLight")?.classList.toggle("active",state.theme==="light");
    $("#settingsSystem")?.classList.toggle("active",state.theme==="system");
    if($("#authTitle"))setAuthMode(state.authMode,false);
    updatePageTitle();
  }
  function applyTheme(){const systemLight=!!(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches);const light=state.theme==="light"||(state.theme==="system"&&systemLight);document.body.classList.toggle("light",light);localStorage.setItem("yv_theme_v2",state.theme);$("#settingsDark")?.classList.toggle("active",state.theme==="dark");$("#settingsLight")?.classList.toggle("active",state.theme==="light");$("#settingsSystem")?.classList.toggle("active",state.theme==="system");}
  function toggleLanguage(){state.language=state.language==="ar"?"en":"ar";localStorage.setItem("yv_language",state.language);applyLanguage();if(state.user)renderDashboard();}
  function toggleTheme(){state.theme=document.body.classList.contains("light")?"dark":"light";applyTheme();}
  function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>el.classList.remove("show"),2600);}
  function message(el,text,error){el.textContent=text;el.classList.toggle("error",!!error);}
  function setAuthMode(mode,reset=true){
    state.authMode=mode;
    const signup=mode==="signup",forgot=mode==="forgot",resetMode=mode==="reset";
    $$(".auth-tabs button").forEach(b=>b.classList.toggle("selected",b.dataset.authTab===mode));
    $(".auth-tabs").classList.toggle("hidden",resetMode);
    $("#authTitle").textContent=signup?t("signupWelcome"):forgot?(state.language==="ar"?"استعادة كلمة المرور":"Reset your password"):resetMode?(state.language==="ar"?"اختر كلمة مرور جديدة":"Choose a new password"):t("loginWelcome");
    $("#authSubtitle").textContent=signup?t("signupSubtitle"):forgot?(state.language==="ar"?"أدخل بريدك لإرسال رابط الاستعادة.":"Enter your email to receive a reset link."):resetMode?(state.language==="ar"?"اكتب كلمة مرور جديدة ثم أكدها لحماية حسابك.":"Set and confirm a new password for your account."):t("loginSubtitle");
    $("#nameField").classList.toggle("hidden",!signup);
    $("#emailField").classList.toggle("hidden",resetMode);
    $("#emailField input").required=!resetMode;
    $("#passwordField").classList.toggle("hidden",forgot);
    $("#passwordField input").required=!forgot;
    $("#passwordField input").autocomplete=resetMode?"new-password":"current-password";
    $("#confirmPasswordField").classList.toggle("hidden",!resetMode);
    $("#confirmPasswordField input").required=resetMode;
    $("#forgotPassword").classList.toggle("hidden",signup||forgot||resetMode);
    $("#authSubmit").textContent=signup?t("signup"):forgot?(state.language==="ar"?"إرسال رابط الاستعادة":"Send reset link"):resetMode?(state.language==="ar"?"حفظ كلمة المرور الجديدة":"Save new password"):t("login");
    if(reset)message($("#authMessage"),"",false);
  }
  function openAuth(mode){$("#authModal").classList.remove("hidden");setAuthMode(mode||"login");}
  function closeAuth(){$("#authModal").classList.add("hidden");}
  async function authSubmit(event){
    event.preventDefault();const form=$("#authForm"),fd=new FormData(form),email=String(fd.get("email")||"").trim(),password=String(fd.get("password")||""),name=String(fd.get("name")||"").trim();
    const button=$("#authSubmit");button.disabled=true;message($("#authMessage"),t("loading"));
    try{
      if(state.authMode==="signup"){
        if(password.length<8)throw new Error(t("passwordShort"));
        const {data,error}=await state.supabase.auth.signUp({email,password,options:{emailRedirectTo:location.origin+"/",data:{display_name:name}}});
        if(error)throw error;
        if(data.session){state.session=data.session;state.user=data.user;closeAuth();await enterApp();}
        else{message($("#authMessage"),t("emailSent"));form.reset();}
      }else if(state.authMode==="forgot"){
        const {error}=await state.supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+"/"});if(error)throw error;message($("#authMessage"),t("resetSent"));
      }else if(state.authMode==="reset"){
        const confirmPassword=String(fd.get("confirmPassword")||"");
        if(password.length<8)throw new Error(t("passwordShort"));
        if(password!==confirmPassword)throw new Error(state.language==="ar"?"كلمتا المرور غير متطابقتين.":"The passwords do not match.");
        const {data,error}=await state.supabase.auth.updateUser({password});if(error)throw error;
        state.user=data.user||state.user;closeAuth();form.reset();state.passwordRecovery=false;await enterApp();toast(state.language==="ar"?"تم تحديث كلمة المرور بنجاح.":"Password updated successfully.");
      }else{
        const {data,error}=await state.supabase.auth.signInWithPassword({email,password});if(error)throw error;
        state.session=data.session;state.user=data.user;closeAuth();form.reset();await enterApp();
      }
    }catch(e){message($("#authMessage"),friendlyAuthError(e),true);}
    finally{button.disabled=false;}
  }
  function friendlyAuthError(e){const s=String(e&&e.message||"");if(/rate|limit|email|smtp|too many/i.test(s))return state.language==="ar"?"تعذر إرسال رسالة التأكيد الآن. حاول مرة أخرى لاحقًا.": "Email service is temporarily unavailable. Please try again later.";if(/invalid login|credentials/i.test(s))return t("invalidLogin");return s.slice(0,200)||t("networkError");}
  async function api(action,options){
    if(state.demo){
      const cfg=options||{},body=cfg.body||{},query=cfg.query||"";
      if(cfg.method==="POST"&&body.action==="create"){
        const slug=body.slug||("demo"+Date.now().toString(36).slice(-6));
        const link={id:"demo-"+Date.now(),slug,destination_url:body.destination_url,title:body.title||slug,created_at:new Date().toISOString(),expires_at:body.expires_at||null,is_active:true};
        state.links.unshift(link);state.analytics.links_count=state.links.length;return {link};
      }
      if(cfg.method==="DELETE"){const id=decodeURIComponent((query.match(/id=([^&]+)/)||[])[1]||"");state.links=state.links.filter(x=>x.id!==id);state.analytics.links_count=state.links.length;return {success:true};}
      if(cfg.method==="PATCH"){const id=decodeURIComponent((query.match(/id=([^&]+)/)||[])[1]||"");const link=state.links.find(x=>x.id===id);if(link)Object.assign(link,body);return {success:true,link};}
      if(action==="list")return {links:state.links};
      if(action==="analytics")return state.analytics;
      if(action==="link-analytics"){
        const id=decodeURIComponent((query.match(/link_id=([^&]+)/)||[])[1]||"");
        const link=state.links.find(item=>item.id===id);
        if(!link)return {error:t("noLinks")};
        const index=Math.max(0,state.links.indexOf(link));
        return {link,total_visits:190+index*73,visits_7d:74+index*19,days:(state.analytics.days||[]).map(day=>({...day,visits:Math.max(1,Math.round(day.visits/(index+2)))})),devices:[{label:"mobile",count:48+index*4},{label:"desktop",count:22+index*3},{label:"tablet",count:4}],referrers:[{label:"Direct",count:31},{label:"youtube.com",count:23},{label:"google.com",count:15}],countries:[],sample_truncated:false};
      }
      return {success:true};
    }
    if(!state.session||!state.session.access_token)throw new Error(t("sessionExpired"));
    const cfg=options||{},url=API_URL+"?action="+encodeURIComponent(action)+(cfg.query||"");
    const headers={"apikey":SUPABASE_KEY,"Authorization":"Bearer "+state.session.access_token};
    if(cfg.body){headers["Content-Type"]="application/json";}
    const response=await fetch(url,{method:cfg.method||"GET",headers,body:cfg.body?JSON.stringify(cfg.body):undefined});
    const data=await response.json().catch(()=>({error:t("networkError")}));
    if(response.status===401){await state.supabase.auth.signOut();throw new Error(t("sessionExpired"));}
    if(!response.ok)throw new Error(data.error||t("networkError"));
    return data;
  }
  async function loadDashboard(){
    const [linksResult,analyticsResult]=await Promise.allSettled([api("list"),api("analytics")]);
    if(linksResult.status==="fulfilled")state.links=Array.isArray(linksResult.value.links)?linksResult.value.links:[];
    else if(linksResult.reason&&/session/i.test(String(linksResult.reason.message)))throw linksResult.reason;
    else toast(t("footerLoadingError"));
    if(analyticsResult.status==="fulfilled")state.analytics=analyticsResult.value;else state.analytics={total_visits:0,visits_7d:0,links_count:state.links.length,days:[]};
    renderDashboard();
  }
  function formatNumber(v){return new Intl.NumberFormat(state.language==="ar"?"ar-EG":"en-US").format(Number(v)||0);}
  function formatDate(value){try{return new Intl.DateTimeFormat(state.language==="ar"?"ar-EG":"en-US",{year:"numeric",month:"short",day:"numeric"}).format(new Date(value));}catch{return t("unknown");}}
  function safeExternalUrl(value){try{const u=new URL(value);return (u.protocol==="https:"||u.protocol==="http:")?u.href:"#";}catch{return "#";}}
  function shortUrl(slug){return location.origin+"/s/"+encodeURIComponent(slug);}
  function linkRow(link,compact){
    const url=shortUrl(link.slug),title=link.title||link.slug,dest=safeExternalUrl(link.destination_url);
    const expired=!!(link.expires_at&&Date.parse(link.expires_at)<=Date.now());
    const active=link.is_active!==false&&!expired;
    const wrapper=document.createElement("div");wrapper.className="link-row";
    const info=document.createElement("div");info.className="link-info";
    const name=document.createElement("div");name.className="link-name";name.textContent=title;
    const short=document.createElement("a");short.className="link-url";short.href=url;short.target="_blank";short.rel="noopener";short.textContent=url;
    const target=document.createElement("span");target.className="link-dest";target.textContent=dest;
    const status=document.createElement("span");status.className="link-status "+(expired?"expired":active?"active":"paused");
    status.textContent=expired?t("expired"):(active?t("activeLink"):t("paused"));
    const date=document.createElement("span");date.className="link-date";date.textContent=formatDate(link.created_at)+(link.expires_at?" • "+formatDate(link.expires_at):"");
    info.append(name,short);if(!compact)info.append(target,date,status);
    const actions=document.createElement("div");actions.className="row-actions";
    actions.append(actionButton("⧉",t("copy"),()=>copyText(url)));
    actions.append(actionButton("▦",t("qr"),()=>openQr(url)));
    actions.append(actionButton("▥",t("linkAnalytics"),()=>openLinkAnalytics(link)));
    actions.append(actionButton("✎",t("editLink"),()=>openEditLink(link)));
    const toggle=actionButton(active?"Ⅱ":"▶",active?t("pause"):t("resume"),()=>toggleLink(link));
    if(expired)toggle.disabled=true;
    actions.append(toggle);
    actions.append(actionButton("×",t("delete"),()=>deleteLink(link.id),true));
    wrapper.append(info,actions);return wrapper;
  }
  function actionButton(symbol,label,handler,danger){const b=document.createElement("button");b.type="button";b.textContent=symbol;b.title=label;b.setAttribute("aria-label",label);if(danger)b.classList.add("delete-btn");b.addEventListener("click",handler);return b;}
  function renderLinkRows(container,items,compact){
    container.replaceChildren();
    if(!items.length){const empty=document.createElement("div");empty.className="empty-state";empty.textContent=t("noLinks");container.append(empty);return;}
    items.forEach(item=>container.append(linkRow(item,compact)));
  }
  function renderChart(element,analytics){
    element.replaceChildren();
    const days=analytics&&Array.isArray(analytics.days)?analytics.days:[];
    if(!days.length||days.every(d=>!Number(d.visits))){const empty=document.createElement("div");empty.className="empty-chart";empty.textContent=t("noData");element.append(empty);return;}
    const max=Math.max(1,...days.map(d=>Number(d.visits)||0));
    days.forEach(d=>{
      const col=document.createElement("div");col.className="chart-col";
      const value=document.createElement("span");value.className="chart-value";value.textContent=formatNumber(d.visits);
      const wrap=document.createElement("div");wrap.className="chart-bar-wrap";
      const bar=document.createElement("div");bar.className="chart-bar";bar.style.height=Math.max(2,(Number(d.visits)||0)/max*100)+"%";wrap.append(bar);
      const day=document.createElement("span");day.className="chart-day";const dt=new Date(d.date+"T12:00:00");day.textContent=t("weekDays")[dt.getDay()];
      col.append(value,wrap,day);element.append(col);
    });
  }
  function renderDashboard(){
    const a=state.analytics||{},count=state.links.length;
    ["totalLinks","analyticsLinks"].forEach(id=>{if($("#"+id))$("#"+id).textContent=formatNumber(id==="totalLinks"?count:(a.links_count??count));});
    ["totalVisits","analyticsTotal"].forEach(id=>{if($("#"+id))$("#"+id).textContent=formatNumber(a.total_visits);});
    ["weekVisits","analyticsWeek"].forEach(id=>{if($("#"+id))$("#"+id).textContent=formatNumber(a.visits_7d);});
    renderChart($("#overviewChart"),a);renderChart($("#analyticsChart"),a);
    renderLinkRows($("#recentLinksTable"),state.links.slice(0,4),true);
    renderLinkRows($("#linksList"),filterLinks(),false);
    $("#linksCount").textContent=count+" LINKS";
    $("#userEmail").textContent=state.user.email||"";
    const display=state.user.user_metadata&&state.user.user_metadata.display_name||state.user.email||"Y";
    $("#userName").textContent=display.toUpperCase().slice(0,22);$("#userInitial").textContent=(display.trim()[0]||"Y").toUpperCase();
    $("#settingsEmail").value=state.user.email||"";$("#displayNameInput").value=state.user.user_metadata&&state.user.user_metadata.display_name||"";
    $("#dashDate").textContent=new Intl.DateTimeFormat(state.language==="ar"?"ar-EG":"en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(new Date());
    $("#yearNow").textContent=new Date().getFullYear();
    applyLanguage();
  }
  function filterLinks(){const q=String($("#linkSearch")?.value||"").trim().toLowerCase();return q?state.links.filter(l=>(l.slug+" "+(l.title||"")+" "+l.destination_url).toLowerCase().includes(q)):state.links;}
  function updatePageTitle(){const active=$(".side-link.active");if(active){const key=active.querySelector("b")?.textContent||t("overview");if($("#pageTitle"))$("#pageTitle").textContent=key;}}
  function showPage(page,shouldLoad=true){
    state.page=page;
    $$(".dash-page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));
    $$(".side-link[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
    updatePageTitle();if(shouldLoad&&(page==="analytics"||page==="overview"))loadDashboard().catch(e=>toast(e.message));
    if(page==="links")renderDashboard();
  }
  async function enterApp(){
    $("#mainHeader").classList.add("hidden");$("#publicView").classList.add("hidden");$("#appView").classList.remove("hidden");
    $("#loginOpen").classList.add("hidden");$("#signupOpen").classList.add("hidden");$("#accountButton").classList.remove("hidden");
    showPage("overview",false);await loadDashboard();
  }
  function leaveApp(){
    state.user=null;state.session=null;state.links=[];state.analytics=null;
    $("#appView").classList.add("hidden");$("#publicView").classList.remove("hidden");$("#mainHeader").classList.remove("hidden");
    $("#loginOpen").classList.remove("hidden");$("#signupOpen").classList.remove("hidden");$("#accountButton").classList.add("hidden");
  }
  async function createLink(event){
    event.preventDefault();
    const destination=$("#destinationUrl").value.trim(),slug=$("#customSlug").value.trim(),title=$("#linkTitle").value.trim(),expiryDays=Number($("#linkExpiry").value||0),expires_at=expiryDays>0?new Date(Date.now()+expiryDays*86400000).toISOString():null;
    try{
      if(!/^https?:\/\//i.test(destination))throw new Error(t("badUrl"));
      if(slug&&!/^[A-Za-z0-9_-]{4,32}$/.test(slug))throw new Error(t("badSlug"));
      $("#createLinkSubmit").disabled=true;message($("#createLinkMessage"),t("loading"));
      if(state.demo){
        const demoSlug=slug||((crypto.randomUUID?crypto.randomUUID().replace(/-/g,""):Math.random().toString(36).slice(2,10)).slice(0,8));
        if(state.links.some(item=>item.slug===demoSlug))throw new Error(state.language==="ar"?"الاسم المختصر مستخدم بالفعل في النسخة التجريبية.":"That alias is already used in this demo.");
        state.links.unshift({id:"demo-"+Date.now(),slug:demoSlug,title:title||new URL(destination).hostname,destination_url:destination,created_at:new Date().toISOString(),is_active:true,expires_at});
        $("#createLinkForm").reset();$("#linkModal").classList.add("hidden");toast(t("linkCreated"));renderDashboard();showPage("links");
        await copyText(shortUrl(demoSlug));return;
      }
      const data=await api("",{method:"POST",body:{action:"create",destination_url:destination,title:title||null,slug:slug||undefined,expires_at}});
      if(!data.link)throw new Error(t("networkError"));
      $("#createLinkForm").reset();$("#linkModal").classList.add("hidden");toast(t("linkCreated"));await loadDashboard();showPage("links");
      const created=shortUrl(data.link.slug);await copyText(created);
    }catch(e){message($("#createLinkMessage"),e.message||t("networkError"),true);}
    finally{$("#createLinkSubmit").disabled=false;}
  }
  async function deleteLink(id){
    if(!confirm(t("confirmDelete")))return;
    try{
      if(state.demo){state.links=state.links.filter(link=>link.id!==id);renderDashboard();toast(t("linkDeleted"));return;}
      await api("",{method:"DELETE",query:"&id="+encodeURIComponent(id)});toast(t("linkDeleted"));await loadDashboard();
    }catch(e){toast(e.message||t("networkError"));}
  }
  async function toggleLink(link){
    const next=link.is_active===false;
    try{
      if(state.demo){link.is_active=next;renderDashboard();toast(t(next?"resumedDone":"pausedDone"));return;}
      await api("",{method:"PATCH",query:"&id="+encodeURIComponent(link.id),body:{is_active:next}});
      toast(t(next?"resumedDone":"pausedDone"));
      await loadDashboard();
    }catch(e){toast(e.message||t("networkError"));}
  }
  function localDateTime(value){
    if(!value)return "";
    const d=new Date(value);if(!Number.isFinite(d.getTime()))return "";
    return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
  }
  function openEditLink(link){
    state.editingLinkId=link.id;
    $("#editLinkTitle").value=link.title||"";
    $("#editLinkExpiry").value=localDateTime(link.expires_at);
    $("#editLinkMessage").textContent="";
    $("#editLinkModal").classList.remove("hidden");
  }
  async function saveLinkChanges(event){
    event.preventDefault();
    const id=state.editingLinkId;if(!id)return;
    const title=$("#editLinkTitle").value.trim();
    const rawExpiry=$("#editLinkExpiry").value;
    let expires_at=null;
    if(rawExpiry){
      const date=new Date(rawExpiry);
      if(!Number.isFinite(date.getTime())||date.getTime()<=Date.now()){
        message($("#editLinkMessage"),state.language==="ar"?"اختر موعد انتهاء في المستقبل.":"Choose an expiration time in the future.",true);return;
      }
      expires_at=date.toISOString();
    }
    if(state.demo){
      const link=state.links.find(item=>item.id===id);
      if(link){link.title=title||null;link.expires_at=expires_at;}
      $("#editLinkModal").classList.add("hidden");state.editingLinkId=null;
      renderDashboard();toast(state.language==="ar"?"تم حفظ تعديلات الرابط في النسخة التجريبية.":"Demo link changes saved.");return;
    }
    const button=$("#editLinkSubmit");button.disabled=true;
    message($("#editLinkMessage"),t("loading"));
    try{
      await api("",{method:"PATCH",query:"&id="+encodeURIComponent(id),body:{title:title||null,expires_at}});
      $("#editLinkModal").classList.add("hidden");state.editingLinkId=null;
      await loadDashboard();toast(state.language==="ar"?"تم حفظ تعديلات الرابط.":"Link changes saved.");
    }catch(e){message($("#editLinkMessage"),e.message||t("networkError"),true);}
    finally{button.disabled=false;}
  }
  async function copyText(value){
    try{await navigator.clipboard.writeText(value);toast(t("copied"));}
    catch{const input=document.createElement("textarea");input.value=value;document.body.append(input);input.select();document.execCommand("copy");input.remove();toast(t("copied"));}
  }
  async function openQr(url){
    state.qrUrl=url;$("#qrUrl").textContent=url;$("#qrModal").classList.remove("hidden");
    try{if(window.QRCode&&QRCode.toCanvas)await QRCode.toCanvas($("#qrCanvas"),url,{width:260,margin:2,color:{dark:"#0B3FA8",light:"#FFFFFF"}});else $("#qrCanvas").getContext("2d").clearRect(0,0,260,260);}
    catch{toast(t("networkError"));}
  }
  function downloadQr(){const canvas=$("#qrCanvas"),a=document.createElement("a");a.href=canvas.toDataURL("image/png");a.download="yovect-link-qr.png";a.click();}
  function renderBreakdown(element,items,kind){
    element.replaceChildren();
    if(!Array.isArray(items)||!items.length){
      const empty=document.createElement("div");empty.className="breakdown-empty";empty.textContent=t("noData");element.append(empty);return;
    }
    items.forEach(item=>{
      const row=document.createElement("div");row.className="breakdown-row";
      const label=document.createElement("span");label.textContent=kind==="devices"?(t(item.label)||t("unknown")):item.label;
      const count=document.createElement("b");count.textContent=formatNumber(item.count);
      row.append(label,count);element.append(row);
    });
  }
  async function openLinkAnalytics(link){
    $("#linkStatsTitle").textContent=link.title||link.slug;
    $("#linkStatsSlug").textContent=shortUrl(link.slug);
    $("#linkStatsTotal").textContent="—";$("#linkStatsWeek").textContent="—";
    $("#linkStatsMessage").textContent=t("loading");
    $("#linkStatsNote").hidden=true;
    $("#linkAnalyticsModal").classList.remove("hidden");
    try{
      const data=await api("link-analytics",{query:"&link_id="+encodeURIComponent(link.id)});
      $("#linkStatsTotal").textContent=formatNumber(data.total_visits);
      $("#linkStatsWeek").textContent=formatNumber(data.visits_7d);
      $("#linkStatsMessage").textContent="";
      renderChart($("#linkStatsChart"),data);
      renderBreakdown($("#linkStatsDevices"),data.devices,"devices");
      renderBreakdown($("#linkStatsReferrers"),data.referrers,"referrers");
      renderBreakdown($("#linkStatsCountries"),data.countries,"countries");
      if(data.sample_truncated){$("#linkStatsNote").hidden=false;$("#linkStatsNote").textContent=t("latestSample");}
    }catch(error){
      $("#linkStatsMessage").textContent=error.message||t("networkError");
    }
  }
  async function saveProfile(){
    if(state.demo){toast(t("demoOnly"));return;}
    const display=$("#displayNameInput").value.trim().slice(0,50);
    try{const {data,error}=await state.supabase.auth.updateUser({data:{display_name:display}});if(error)throw error;state.user=data.user;renderDashboard();toast(t("profileSaved"));}
    catch(e){toast(e.message||t("networkError"));}
  }
  async function logout(){if(state.demo){state.demo=false;state.user=null;state.session=null;state.links=[];state.analytics=null;$("#demoBanner")?.remove();leaveApp();return;}await state.supabase.auth.signOut();leaveApp();}
  function startDemo(){
    state.demo=true;state.session={access_token:"demo-session"};state.user={email:"demo@yovect.link",user_metadata:{display_name:"YOVECT DEMO"}};
    const now=new Date(),ago=n=>new Date(now.getTime()-n*86400000).toISOString();
    state.links=[
      {id:"demo-1",slug:"welcome2026",title:"رابط الترحيب",destination_url:"https://example.com/welcome",created_at:ago(0),is_active:true},
      {id:"demo-2",slug:"youtube-demo",title:"قناة يوتيوب",destination_url:"https://youtube.com",created_at:ago(1),is_active:true},
      {id:"demo-3",slug:"offer-week",title:"عرض الأسبوع",destination_url:"https://example.org/offer",created_at:ago(2),is_active:false,expires_at:ago(-5)},
      {id:"demo-4",slug:"social-page",title:"صفحة التواصل",destination_url:"https://example.net/social",created_at:ago(4),is_active:true}
    ];
    state.analytics={total_visits:1284,visits_7d:436,links_count:4,days:[38,52,44,79,61,93,69].map((visits,i)=>({date:ago(6-i).slice(0,10),visits}))};
    const banner=document.createElement("div");banner.id="demoBanner";banner.className="demo-banner";banner.innerHTML='<b>● '+t("demoLabel")+'</b><small>'+t("demoWelcome")+'</small><button type="button" id="demoExit">'+t("demoExit")+'</button>';
    $("#appView").prepend(banner);enterApp().then(()=>toast(t("demoLabel")));$("#demoExit").addEventListener("click",logout);
  }
  function wire(){
    $("#demoOpen")?.addEventListener("click",startDemo);
    $("#languageToggle").addEventListener("click",toggleLanguage);$("#dashLanguage").addEventListener("click",toggleLanguage);
    $("#themeToggle").addEventListener("click",toggleTheme);$("#dashTheme").addEventListener("click",toggleTheme);
    $("#loginOpen").addEventListener("click",()=>openAuth("login"));$("#signupOpen").addEventListener("click",()=>openAuth("signup"));$("#heroSignup").addEventListener("click",()=>openAuth("signup"));$("#bottomSignup").addEventListener("click",()=>openAuth("signup"));$("#accountButton").addEventListener("click",()=>showPage("settings"));
    $("#authClose").addEventListener("click",closeAuth);$("#authModal").addEventListener("click",e=>{if(e.target.id==="authModal")closeAuth();});
    $("#authForm").addEventListener("submit",authSubmit);$$("[data-auth-tab]").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.authTab)));
    $("#forgotPassword").addEventListener("click",()=>setAuthMode("forgot"));
    $("#linkClose").addEventListener("click",()=>$("#linkModal").classList.add("hidden"));$("#linkModal").addEventListener("click",e=>{if(e.target.id==="linkModal")$("#linkModal").classList.add("hidden");});
    $("#editLinkClose").addEventListener("click",()=>$("#editLinkModal").classList.add("hidden"));$("#editLinkModal").addEventListener("click",e=>{if(e.target.id==="editLinkModal")$("#editLinkModal").classList.add("hidden");});$("#editLinkForm").addEventListener("submit",saveLinkChanges);
    $("#linkStatsClose").addEventListener("click",()=>$("#linkAnalyticsModal").classList.add("hidden"));$("#linkAnalyticsModal").addEventListener("click",e=>{if(e.target.id==="linkAnalyticsModal")$("#linkAnalyticsModal").classList.add("hidden");});
    $("#createLinkForm").addEventListener("submit",createLink);$("#qrClose").addEventListener("click",()=>$("#qrModal").classList.add("hidden"));$("#qrModal").addEventListener("click",e=>{if(e.target.id==="qrModal")$("#qrModal").classList.add("hidden");});$("#downloadQr").addEventListener("click",downloadQr);
    $("#logoutBtn").addEventListener("click",logout);$("#saveProfile").addEventListener("click",saveProfile);
    $("#mobileMenuToggle")?.addEventListener("click",()=>{const opened=$("#appView").classList.toggle("sidebar-open");$("#mobileMenuToggle")?.setAttribute("aria-expanded",String(opened));});
    $("#sidebarBackdrop")?.addEventListener("click",()=>{$("#appView").classList.remove("sidebar-open");$("#mobileMenuToggle")?.setAttribute("aria-expanded","false");});
    document.addEventListener("keydown",event=>{if(event.key==="Escape"){$("#appView").classList.remove("sidebar-open");$("#mobileMenuToggle")?.setAttribute("aria-expanded","false");}});

    $("#linkSearch").addEventListener("input",()=>renderLinkRows($("#linksList"),filterLinks(),false));
    $$("[data-action='new-link']").forEach(b=>b.addEventListener("click",()=>{$("#createLinkMessage").textContent="";$("#linkModal").classList.remove("hidden");}));
    $("[data-page]").forEach(b=>b.addEventListener("click",()=>{showPage(b.dataset.page);$("#appView").classList.remove("sidebar-open");$("#mobileMenuToggle")?.setAttribute("aria-expanded","false");}));
    $("#settingsArabic").addEventListener("click",()=>{state.language="ar";localStorage.setItem("yv_language","ar");applyLanguage();renderDashboard();});
    $("#settingsEnglish").addEventListener("click",()=>{state.language="en";localStorage.setItem("yv_language","en");applyLanguage();renderDashboard();});
    $("#settingsDark").addEventListener("click",()=>setTheme("dark"));$("#settingsLight").addEventListener("click",()=>setTheme("light"));
    $("#settingsSystem").addEventListener("click",()=>setTheme("system"));
  }
  function setTheme(value){state.theme=value;applyTheme();}
  function init(){
    wire();applyTheme();applyLanguage();
    const appearance=window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)");
    if(appearance){const followSystem=()=>{if(state.theme==="system")applyTheme();};if(appearance.addEventListener)appearance.addEventListener("change",followSystem);else if(appearance.addListener)appearance.addListener(followSystem); }
    if(!window.supabase||!window.supabase.createClient){toast(t("networkError"));return;}
    state.supabase=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    if(new URLSearchParams(location.search).get("demo")==="1"){startDemo();return;}
    state.supabase.auth.onAuthStateChange(async(event,session)=>{
      if(session){
        state.session=session;state.user=session.user;
        if(event==="PASSWORD_RECOVERY"){state.passwordRecovery=true;openAuth("reset");return;}
        await enterApp();
      }else if(event==="SIGNED_OUT")leaveApp();
    });
    state.supabase.auth.getSession().then(({data,error})=>{if(error){toast(t("networkError"));return;}if(data.session){state.session=data.session;state.user=data.session.user;if(!state.passwordRecovery)enterApp().catch(e=>toast(e.message));}});
  }
  document.addEventListener("DOMContentLoaded",init);
})();
