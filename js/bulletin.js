// TRİBÜN — bulletin.js
// Üst bülten çubuğu verileri ve kontrolleri

(function () {
  const items = [
    {
      meta: "Resmî transfer · 13 Aralık",
      headline: "Náutico, stoper Yan Souto ile ön sözleşme imzaladı"
    },
    {
      meta: "Süper Lig · 14 Aralık",
      headline: "Gaziantep FK – Beşiktaş karşılaşması 20.00'de başlıyor"
    },
    {
      meta: "Şampiyonlar Ligi · 5. Hafta",
      headline: "Real Madrid 15 puanla liderliğini sürdürdü"
    }
  ];

  let idx = 0;

  function render() {
    const bar = document.getElementById("bulten");
    const dateEl = document.getElementById("bulletin-date");
    const metaEl = document.getElementById("bulletin-meta");
    const headlineEl = document.getElementById("bulletin-headline");
    if (!bar || !metaEl || !headlineEl) return;

    bar.hidden = false;
    if (dateEl) dateEl.textContent = "14 Aralık";
    metaEl.textContent = items[idx].meta;
    headlineEl.textContent = items[idx].headline;
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    const prev = document.getElementById("bulletin-prev");
    const next = document.getElementById("bulletin-next");
    if (prev) {
      prev.addEventListener("click", () => {
        idx = (idx - 1 + items.length) % items.length;
        render();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        idx = (idx + 1) % items.length;
        render();
      });
    }
  });
})();
