(() => {
  "use strict";
  const button = document.getElementById("legalLang");
  const arabic = document.getElementById("legalAr");
  const english = document.getElementById("legalEn");
  if (!button || !arabic || !english) return;
  button.addEventListener("click", () => {
    const showEnglish = english.hidden;
    english.hidden = !showEnglish;
    arabic.hidden = showEnglish;
    document.documentElement.lang = showEnglish ? "en" : "ar";
    document.documentElement.dir = showEnglish ? "ltr" : "rtl";
    button.textContent = showEnglish ? "عربي" : "EN";
  });
})();
