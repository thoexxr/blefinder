(function () {
  var KEY = "blefinder.lang";
  var order = ["en","zh","ja","ko","de","fr","es","pt"];
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  var qs = new URLSearchParams(location.search).get("lang");
  var nav = (navigator.language || "en").toLowerCase();
  var guess = "en";
  if (nav.indexOf("zh") === 0) guess = "zh";
  else if (nav.indexOf("ja") === 0) guess = "ja";
  else if (nav.indexOf("ko") === 0) guess = "ko";
  else if (nav.indexOf("de") === 0) guess = "de";
  else if (nav.indexOf("fr") === 0) guess = "fr";
  else if (nav.indexOf("es") === 0) guess = "es";
  else if (nav.indexOf("pt") === 0) guess = "pt";
  var lang = qs || stored || guess;
  if (order.indexOf(lang) < 0) lang = "en";

  var EMAIL = '<a href="mailto:1132387609@qq.com">1132387609@qq.com</a>';

  function apply(l) {
    var dict = (window.I18N && window.I18N[l]) || window.I18N.en;
    document.documentElement.lang = dict.html_lang || l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var s = dict[key] != null ? dict[key] : (window.I18N.en[key] || "");
      if (s.indexOf("{email}") >= 0) {
        el.innerHTML = s.replace("{email}", EMAIL);
      } else {
        el.textContent = s;
      }
    });
    var sel = document.getElementById("lang");
    if (sel) sel.value = l;
  }

  function setLang(l) {
    if (order.indexOf(l) < 0) l = "en";
    try { localStorage.setItem(KEY, l); } catch (e) {}
    apply(l);
  }

  apply(lang);
  var sel = document.getElementById("lang");
  if (sel) {
    sel.value = lang;
    sel.addEventListener("change", function () { setLang(sel.value); });
  }
})();
