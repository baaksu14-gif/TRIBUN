// TRİBÜN — basketball.js
// Basketbol bölümü: /api/live-scores?sport=basketball üzerinden NBA canlı skorları + BSL/EuroLeague

(function () {
  let activeView = "live";
  let activeLeague = "bsl";
  let nbaMatches = [];

  const LOCAL_GAMES = {
    bsl: [
      { home: "Fenerbahçe Beko", away: "Anadolu Efes", score: "84 - 79", status: "MS · BSL" },
      { home: "Beşiktaş Fibabanka", away: "Galatasaray", score: "78 - 74", status: "MS · BSL" },
      { home: "Karşıyaka", away: "Türk Telekom", score: "20:00", status: "Yaklaşan" }
    ],
    euroleague: [
      { home: "Panathinaikos", away: "Fenerbahçe Beko", score: "76 - 81", status: "MS · EL" },
      { home: "Real Madrid", away: "Anadolu Efes", score: "22:45", status: "Yaklaşan" }
    ]
  };

  function renderCards(container, list) {
    if (!container) return;
    if (!list.length) {
      container.innerHTML = `<p class="muted">Şu an görüntülenecek maç bulunmuyor.</p>`;
      return;
    }
    container.innerHTML = list
      .map(
        (g) => `
      <article class="bball-card">
        <div class="bball-card-head">
          <span>${g.league || "Basketbol"}</span>
          <span>${g.status || ""}</span>
        </div>
        <div class="bball-row">
          <span class="bball-team">${g.homeLogo ? `<img src="${g.homeLogo}" alt="">` : ""}${g.home}</span>
          <strong>${g.score || "–"}</strong>
        </div>
        <div class="bball-row">
          <span class="bball-team">${g.awayLogo ? `<img src="${g.awayLogo}" alt="">` : ""}${g.away}</span>
        </div>
      </article>
    `
      )
      .join("");
  }

  async function loadNba() {
    const liveStatus = document.getElementById("basketball-live-status");
    const liveGames = document.getElementById("basketball-live-games");
    try {
      const res = await fetch("/api/live-scores?sport=basketball");
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      nbaMatches = data.matches || [];
      if (liveStatus) {
        liveStatus.textContent = nbaMatches.length
          ? `NBA & Avrupa · ${nbaMatches.length} güncel maç`
          : "Şu an canlı NBA maçı yok, güncel fikstür aşağıda.";
      }
      renderCards(liveGames, nbaMatches.length ? nbaMatches : LOCAL_GAMES.bsl);
    } catch (_) {
      if (liveStatus) liveStatus.textContent = "Öne çıkan basketbol maçları";
      renderCards(liveGames, LOCAL_GAMES.bsl);
    }
  }

  function updateView() {
    const liveSec = document.getElementById("basketball-live");
    const matchesWrap = document.getElementById("basketball-matches");
    const newsWrap = document.getElementById("basketball-news");

    if (liveSec) liveSec.hidden = activeView !== "live";
    if (matchesWrap) matchesWrap.hidden = activeView === "live" || activeView === "news";
    if (newsWrap) newsWrap.hidden = activeView !== "news";

    if (activeView !== "live" && activeView !== "news") {
      const gamesEl = document.getElementById("basketball-games");
      const titleEl = document.getElementById("basketball-league-title");
      const titles = {
        bsl: "Basketbol Süper Ligi",
        euroleague: "EuroLeague",
        nba: "NBA"
      };
      if (titleEl) titleEl.textContent = titles[activeLeague] || "Basketbol";
      const list = activeLeague === "nba" ? nbaMatches : LOCAL_GAMES[activeLeague] || [];
      renderCards(gamesEl, list);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-basketball-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeView = btn.dataset.basketballView;
        document.querySelectorAll("[data-basketball-view]").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        updateView();
      });
    });

    document.querySelectorAll("[data-basketball-league]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLeague = btn.dataset.basketballLeague;
        document.querySelectorAll("[data-basketball-league]").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        updateView();
      });
    });

    loadNba();
  });
})();
