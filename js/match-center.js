// TRİBÜN — match-center.js
// Maçlar merkezi: /api/live-scores üzerinden anlık maç verisi + otomatik yenileme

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

  const FALLBACK_MATCHES = [
    {
      league: "Trendyol Süper Lig",
      date: "14 Ara",
      phase: "live",
      home: "Gaziantep FK",
      away: "Beşiktaş",
      homeLogo: "https://a.espncdn.com/i/teamlogos/soccer/500/20070.png",
      awayLogo: "https://a.espncdn.com/i/teamlogos/soccer/500/1895.png",
      score: "0 - 0",
      status: "Canlı · 21'",
      homeForm: ["M", "M", "M", "M", "M"],
      awayForm: ["G", "B", "G", "G", "B"]
    }
  ];

  let allMatches = FALLBACK_MATCHES;
  let activeLeague = "all";

  function formClass(code) {
    if (code === "G") return "win";
    if (code === "B") return "draw";
    return "loss";
  }

  function renderFormRow(form) {
    if (!form || !form.length) {
      return `<div class="form-caption">Form verisi yok</div>`;
    }
    return `
      <div class="form-badges">
        ${form.map((f) => `<span class="form-badge ${formClass(f)}">${f}</span>`).join("")}
      </div>
      <div class="form-caption">Bu turnuvadaki maçlar</div>
    `;
  }

  function renderMatches() {
    const feature = document.getElementById("center-feature");
    const caption = document.getElementById("center-live-caption");
    if (!feature) return;

    const list =
      activeLeague === "all"
        ? allMatches
        : allMatches.filter((m) => m.league === activeLeague);

    const liveCount = list.filter((m) => m.phase === "live").length;
    if (caption) {
      caption.textContent =
        liveCount > 0
          ? `${liveCount} canlı maç · Toplam ${list.length} karşılaşma`
          : `${list.length} güncel karşılaşma`;
    }

    if (!list.length) {
      feature.innerHTML = `<p class="muted">Bu ligde şu an listelenecek maç bulunmuyor.</p>`;
      return;
    }

    feature.innerHTML = list
      .map(
        (m) => `
      <article class="match-feature-card">
        <div class="match-feature-head">
          <span>${m.league}</span>
          <time>${m.date || ""}</time>
        </div>
        <div class="match-feature-body">
          <div class="match-feature-team">
            ${m.homeLogo ? `<img src="${m.homeLogo}" alt="${m.home}" width="54" height="54" loading="lazy">` : ""}
            <strong>${m.home}</strong>
          </div>
          <div class="match-feature-score">
            <span class="score-num">${m.score}</span>
            <span class="match-live-pill">${m.status}</span>
            <span class="match-form-label">Son 5 maç</span>
          </div>
          <div class="match-feature-team">
            ${m.awayLogo ? `<img src="${m.awayLogo}" alt="${m.away}" width="54" height="54" loading="lazy">` : ""}
            <strong>${m.away}</strong>
          </div>
        </div>
        <div class="match-feature-forms">
          <div>${renderFormRow(m.homeForm)}</div>
          <div>${renderFormRow(m.awayForm)}</div>
        </div>
      </article>
    `
      )
      .join("");
  }

  async function fetchLiveMatches() {
    try {
      const res = await fetch("/api/live-scores");
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.matches) && data.matches.length > 0) {
        allMatches = data.matches;
        renderMatches();
      }
    } catch (_) {
      // Yerel dosya veya ağ hatasında mevcut veriyi koru
    }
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
        activeLeague = btn.dataset.centerLeague;
        renderMatches();
      });
    }

    renderMatches();
    fetchLiveMatches();
    setInterval(fetchLiveMatches, 45000);
  });
})();
