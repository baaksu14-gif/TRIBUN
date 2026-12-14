// TRİBÜN — match-center.js
// Maçlar merkezi: lig filtreleri ve kaydırılabilir canlı maç kartları

(function () {
  const LEAGUES = [
    "Trendyol Süper Lig",
    "Premier Lig",
    "La Liga",
    "Trendyol 1. Lig",
    "Serie A",
    "Bundesliga",
    "Ligue 1"
  ];

  const MATCHES = [
    {
      league: "Trendyol Süper Lig",
      date: "14 Ara",
      home: "Gaziantep FK",
      away: "Beşiktaş",
      homeLogo: "https://a.espncdn.com/i/teamlogos/soccer/500/20070.png",
      awayLogo: "https://a.espncdn.com/i/teamlogos/soccer/500/1895.png",
      score: "0 - 0",
      status: "Canlı · 21'",
      homeForm: ["M", "M", "M", "M", "M"],
      awayForm: ["G", "B", "G", "G", "B"]
    },
    {
      league: "Premier Lig",
      date: "14 Ara",
      home: "Hull City",
      away: "Watford",
      homeLogo: "https://a.espncdn.com/i/teamlogos/soccer/500/306.png",
      awayLogo: "https://a.espncdn.com/i/teamlogos/soccer/500/395.png",
      score: "2 - 1",
      status: "MS",
      homeForm: ["G", "B", "G", "M", "G"],
      awayForm: ["B", "M", "G", "B", "M"]
    }
  ];

  function formClass(code) {
    if (code === "G") return "win";
    if (code === "B") return "draw";
    return "loss";
  }

  function renderMatches(selectedLeague) {
    const feature = document.getElementById("center-feature");
    const caption = document.getElementById("center-live-caption");
    if (!feature) return;

    const list =
      selectedLeague === "all"
        ? MATCHES
        : MATCHES.filter((m) => m.league === selectedLeague);

    if (caption) {
      caption.textContent = `${list.length} canlı / güncel maç`;
    }

    feature.innerHTML = list
      .map(
        (m) => `
      <article class="match-feature-card">
        <div class="match-feature-head">
          <span>${m.league}</span>
          <time>${m.date}</time>
        </div>
        <div class="match-feature-body">
          <div class="match-feature-team">
            <img src="${m.homeLogo}" alt="${m.home}" width="52" height="52">
            <strong>${m.home}</strong>
          </div>
          <div class="match-feature-score">
            <span class="score-num">${m.score}</span>
            <span class="match-live-pill">${m.status}</span>
            <span class="match-form-label">Son 5 maç</span>
          </div>
          <div class="match-feature-team">
            <img src="${m.awayLogo}" alt="${m.away}" width="52" height="52">
            <strong>${m.away}</strong>
          </div>
        </div>
        <div class="match-feature-forms">
          <div>
            <div class="form-badges">
              ${m.homeForm.map((f) => `<span class="form-badge ${formClass(f)}">${f}</span>`).join("")}
            </div>
            <div class="form-caption">Bu turnuvadaki maçlar</div>
          </div>
          <div>
            <div class="form-badges">
              ${m.awayForm.map((f) => `<span class="form-badge ${formClass(f)}">${f}</span>`).join("")}
            </div>
            <div class="form-caption">Bu turnuvadaki maçlar</div>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const compBar = document.querySelector("#maclar .center-competitions");
    if (compBar) {
      LEAGUES.forEach((league) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.centerLeague = league;
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = league;
        compBar.appendChild(btn);
      });

      compBar.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-center-league]");
        if (!btn) return;
        compBar.querySelectorAll("button").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderMatches(btn.dataset.centerLeague);
      });
    }

    renderMatches("all");
  });
})();
