// TRİBÜN — rankings.js
// Oyuncular sayfası: Süper Lig gol ve asist krallığı

(function () {
  const DATA = {
    goals: [
      { name: "Victor Osimhen", team: "Galatasaray", val: 11 },
      { name: "Ciro Immobile", team: "Beşiktaş", val: 9 },
      { name: "Youssef En-Nesyri", team: "Fenerbahçe", val: 8 },
      { name: "Krzysztof Piątek", team: "Başakşehir", val: 8 },
      { name: "Simon Banza", team: "Trabzonspor", val: 7 }
    ],
    assists: [
      { name: "Dušan Tadić", team: "Fenerbahçe", val: 8 },
      { name: "Gabriel Sara", team: "Galatasaray", val: 7 },
      { name: "Rafa Silva", team: "Beşiktaş", val: 6 },
      { name: "Barış Alper Yılmaz", team: "Galatasaray", val: 5 },
      { name: "Edin Višća", team: "Trabzonspor", val: 5 }
    ]
  };

  function render(type) {
    const list = document.getElementById("rank-list");
    const summary = document.getElementById("rank-summary");
    if (!list) return;
    const rows = DATA[type] || DATA.goals;
    if (summary) {
      summary.textContent = type === "goals" ? "Süper Lig gol krallığı liderleri" : "Süper Lig asist krallığı liderleri";
    }
    list.innerHTML = rows
      .map(
        (p, i) => `
      <li style="display:flex;justify-content:space-between;padding:0.55rem 0;border-bottom:1px solid var(--border);">
        <span><strong>${i + 1}.</strong> ${p.name} <small class="muted">· ${p.team}</small></span>
        <strong>${p.val}</strong>
      </li>
    `
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-rank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-rank]").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        render(btn.dataset.rank);
      });
    });
    render("goals");
  });
})();
