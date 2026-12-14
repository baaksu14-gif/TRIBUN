// TRİBÜN — app.js
// Ana sayfa yönlendirme (hash routing) ve temel etkileşimler

(function () {
  const PAGE_IDS = [
    "kesfet",
    "maclar",
    "arsiv",
    "arama",
    "oyuncular",
    "sampiyonlar-ligi",
    "derbi",
    "basketbol"
  ];

  function showSection(targetId) {
    const id = PAGE_IDS.includes(targetId) ? targetId : "kesfet";
    PAGE_IDS.forEach((pageId) => {
      const el = document.getElementById(pageId);
      if (el) el.hidden = pageId !== id;
    });

    document.querySelectorAll(".main-navigation a").forEach((link) => {
      const href = (link.getAttribute("href") || "").replace("#", "");
      link.classList.toggle("active", href === id);
    });
  }

  function handleHashChange() {
    const hash = window.location.hash.replace("#", "");
    if (PAGE_IDS.includes(hash)) {
      showSection(hash);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initial = window.location.hash.replace("#", "");
    showSection(PAGE_IDS.includes(initial) ? initial : "kesfet");

    window.addEventListener("hashchange", handleHashChange);

    const searchBtn = document.getElementById("search");
    if (searchBtn) {
      searchBtn.addEventListener("click", () => {
        window.location.hash = "#arama";
      });
    }

    const bulletinBtn = document.getElementById("center-bulletin");
    const bulletinDialog = document.getElementById("bulletin-dialog");
    if (bulletinBtn && bulletinDialog && typeof bulletinDialog.showModal === "function") {
      bulletinBtn.addEventListener("click", () => bulletinDialog.showModal());
    }
  });
})();
