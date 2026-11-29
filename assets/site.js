/* Giona Digital – tüm sayfalarda ortak davranışlar: tema, mobil menü, kopyala butonları, formlar. */
(function () {
  "use strict";
  var root = document.documentElement;

  /* ---------- Tema ---------- */
  try { var saved = localStorage.getItem("giona-theme"); if (saved) root.dataset.theme = saved; } catch (e) {}
  function isDark() {
    if (root.dataset.theme) return root.dataset.theme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function announce() { document.dispatchEvent(new CustomEvent("giona:theme")); }
  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("giona-theme", next); } catch (e) {}
    announce();
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", announce);
  if (root.dataset.theme) announce(); // sayfa betikleri kayıtlı temayla renklerini yenilesin

  /* ---------- Mobil menü ---------- */
  var menuBtn = document.getElementById("menuBtn"), navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- Kopyala butonları ---------- */
  document.querySelectorAll(".copy-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = document.getElementById(b.dataset.copy), text = el.textContent;
      function selectIt() { var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "Seçildi"; }
      try { navigator.clipboard.writeText(text).then(function () { b.textContent = "Kopyalandı"; }, selectIt); }
      catch (e) { selectIt(); }
      setTimeout(function () { b.textContent = "Kopyala"; }, 1800);
    });
  });

  /* ---------- Çerez onayı + Google İzin Modu ----------
     GTM_ID: Yayına girdikten sonra Google Tag Manager kapsayıcı kimliğini yazın (ör. "GTM-ABC1234").
     Boş kaldığı sürece hiçbir izleme kodu yüklenmez. GTM, yalnızca ziyaretçi analitik ya da
     pazarlama çerezlerine onay verirse yüklenir.
     GA4_ID: Tag Manager kullanmadan doğrudan Google Analytics 4 bağlamak için ölçüm kimliği
     (ör. "G-ABC123XYZ"). GTM içinde GA4 etiketi kuracaksanız bunu boş bırakın, iki kez sayılmasın. */
  var GTM_ID = "GTM-N33Z6B3T";
  var GA4_ID = "G-P47Y4NZ336";
  var CONSENT_KEY = "giona-consent", CONSENT_DAYS = 365;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", wait_for_update: 500 });

  function readConsent() {
    try {
      var c = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
      if (c && Date.now() - c.ts < CONSENT_DAYS * 864e5) return c;
    } catch (e) {}
    return null;
  }
  var gtmLoaded = false, ga4Loaded = false;
  function applyConsent(c) {
    gtag("consent", "update", {
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: c.marketing ? "granted" : "denied",
      ad_user_data: c.marketing ? "granted" : "denied",
      ad_personalization: c.marketing ? "granted" : "denied"
    });
    if (GTM_ID && !gtmLoaded && (c.analytics || c.marketing)) {
      gtmLoaded = true;
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      var s = document.createElement("script"); s.async = true;
      s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID);
      document.head.appendChild(s);
    }
    if (GA4_ID && !ga4Loaded && c.analytics) {
      ga4Loaded = true;
      var g = document.createElement("script"); g.async = true;
      g.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
      document.head.appendChild(g);
      gtag("js", new Date());
      gtag("config", GA4_ID);
    }
    document.dispatchEvent(new CustomEvent("giona:consent", { detail: c }));
  }
  function saveConsent(analytics, marketing) {
    var c = { analytics: !!analytics, marketing: !!marketing, ts: Date.now() };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch (e) {}
    applyConsent(c);
    banner.hidden = true;
  }

  var banner = document.createElement("section");
  banner.className = "cookie-banner"; banner.hidden = true;
  banner.setAttribute("role", "dialog"); banner.setAttribute("aria-label", "Çerez tercihleri");
  banner.innerHTML =
    '<div class="cb-text"><b>Çerezler</b><p>Sitenin çalışması için zorunlu çerezler kullanıyoruz. Ziyaretleri ölçmek için analitik çerezleri yalnızca onay verirseniz kullanırız. Ayrıntılar: <a href="cerez-politikasi.html">Çerez Politikası</a>, <a href="kvkk.html">KVKK Aydınlatma Metni</a>.</p></div>' +
    '<div class="cb-prefs" hidden>' +
      '<label><input type="checkbox" id="cbNecessary" checked disabled> <span><b>Zorunlu</b> · Tercihlerinizi ve temel işlevleri hatırlar</span></label>' +
      '<label><input type="checkbox" id="cbAnalytics"> <span><b>Analitik</b> · Google Analytics ile anonim ziyaret istatistikleri</span></label>' +
      '<label><input type="checkbox" id="cbMarketing"> <span><b>Pazarlama</b> · Reklam ölçümü ve yeniden pazarlama</span></label>' +
    '</div>' +
    '<div class="cb-actions">' +
      '<button type="button" class="btn btn-ghost" data-cb="reject">Reddet</button>' +
      '<button type="button" class="btn btn-ghost" data-cb="prefs">Tercihler</button>' +
      '<button type="button" class="btn btn-ghost" data-cb="save" hidden>Seçimi kaydet</button>' +
      '<button type="button" class="btn btn-primary" data-cb="accept">Tümünü kabul et</button>' +
    '</div>';
  document.body.appendChild(banner);
  var prefs = banner.querySelector(".cb-prefs"), saveBtn = banner.querySelector('[data-cb="save"]'), prefsBtn = banner.querySelector('[data-cb="prefs"]');
  function openBanner(showPrefs) {
    var c = readConsent();
    banner.querySelector("#cbAnalytics").checked = !!(c && c.analytics);
    banner.querySelector("#cbMarketing").checked = !!(c && c.marketing);
    prefs.hidden = !showPrefs; saveBtn.hidden = !showPrefs; prefsBtn.hidden = !!showPrefs;
    banner.hidden = false;
  }
  banner.addEventListener("click", function (e) {
    var a = e.target.closest("[data-cb]"); if (!a) return;
    var act = a.dataset.cb;
    if (act === "accept") saveConsent(true, true);
    else if (act === "reject") saveConsent(false, false);
    else if (act === "prefs") { prefs.hidden = false; saveBtn.hidden = false; prefsBtn.hidden = true; }
    else if (act === "save") saveConsent(banner.querySelector("#cbAnalytics").checked, banner.querySelector("#cbMarketing").checked);
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-cookie-settings]")) { e.preventDefault(); openBanner(true); }
  });
  var existing = readConsent();
  if (existing) applyConsent(existing); else openBanner(false);

  /* ---------- Formlar ----------
     Her formun data-endpoint özelliğine Formspree, Getform veya kendi sunucunuzun adresini yazın.
     Boş kaldığı sürece form hiçbir yere gönderilmez ve ziyaretçiye bunu söyler. */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fields = form.querySelectorAll("[required]");
      for (var i = 0; i < fields.length; i++) {
        var f = fields[i], label = f.dataset.label || "Bu alan";
        if (f.type === "checkbox" && !f.checked) { status.textContent = "Devam etmek için \"" + label + "\" kutusunu işaretleyin."; f.focus(); return; }
        if (f.type !== "checkbox" && !f.value.trim()) { status.textContent = label + " alanını doldurun."; f.focus(); return; }
        if (f.type === "email" && !EMAIL.test(f.value.trim())) { status.textContent = "E-posta adresi geçerli görünmüyor. Örnek: ad@sirket.com"; f.focus(); return; }
      }
      var endpoint = form.dataset.endpoint || "";
      if (!endpoint) {
        status.textContent = form.dataset.offline || "Form henüz bir e-posta servisine bağlı değil. Şimdilik bize e-posta ile ulaşın.";
        return;
      }
      var hp = form.querySelector('input[name="botcheck"]');
      if (hp && hp.checked) { status.textContent = form.dataset.success || "Teşekkürler."; form.reset(); return; }
      // Aynı adlı onay kutularını (ilgi alanları, kategoriler) tek satırda birleştir
      var raw = new FormData(form), data = {};
      raw.forEach(function (v, k) {
        if (k === "botcheck") return;
        data[k] = data[k] ? data[k] + ", " + v : v;
      });
      status.textContent = "Gönderiliyor…";
      var submitBtn = form.querySelector('[type="submit"]'); if (submitBtn) submitBtn.disabled = true;
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.success !== false }; }); })
        .then(function (r) {
          if (submitBtn) submitBtn.disabled = false;
          if (!r.ok) throw new Error();
          status.textContent = form.dataset.success || "Teşekkürler. Talebiniz bize ulaştı.";
          form.reset();
        })
        .catch(function () { if (submitBtn) submitBtn.disabled = false; status.textContent = "Gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin ya da e-posta ile yazın."; });
    });
  });
})();
