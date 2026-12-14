// TRİBÜN — i18n.js
// TR / EN dil seçici

(function () {
  const DICT = {
    tr: {
      centerTitle: "Maçlar",
      centerDesc: "Maçlar, puan durumu, liderler ve güncel gelişmeler.",
      discoverTitle: "Keşfet",
      discoverDesc: "Futbol gündemi ve öne çıkan haberler."
    },
    en: {
      centerTitle: "Matches",
      centerDesc: "Matches, standings, leaders and latest updates.",
      discoverTitle: "Discover",
      discoverDesc: "Football agenda and featured stories."
    }
  };

  function applyLang(lang) {
    const t = DICT[lang] || DICT.tr;
    document.documentElement.lang = lang;
    const ct = document.getElementById("center-title");
    if (ct) ct.textContent = t.centerTitle;
    const cd = ct?.nextElementSibling;
    if (cd) cd.textContent = t.centerDesc;
    const dt = document.getElementById("discover-title");
    if (dt) dt.textContent = t.discoverTitle;
    const dd = document.getElementById("discover-description");
    if (dd) dd.textContent = t.discoverDesc;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".language-switch button[data-language]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".language-switch button[data-language]").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        applyLang(btn.dataset.language);
      });
    });
  });
})();
