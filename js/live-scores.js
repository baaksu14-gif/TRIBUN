// TRİBÜN — live-scores.js
// Keşfet sayfasındaki Canlı Skorlar widget'ı (/api/live-scores)

(function () {
  let phaseFilter = "all";
  let matches = [];

  function render() {
    const listEl = document.getElementById("live-scores-list");
    const emptyEl = document.getElementById("live-scores-empty");
    const countEl = document.getElementById("live-scores-count");
    if (!listEl) return;

    const liveCount = matches.filter((m) => m.phase === "live").length;
    if (countEl) {
      countEl.hidden = liveCount === 0;
      countEl.textContent = liveCount > 0 ? `(${liveCount})` : "";
    }

    const filtered =
      phaseFilter === "all" ? matches : matches.filter((m) => m.phase === phaseFilter);

    if (!filtered.length) {
      listEl.innerHTML = "";
      if (emptyEl) {
        emptyEl.hidden = false;
        emptyEl.textContent = "Seçilen filtrede maç bulunamadı.";
      }
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    listEl.innerHTML = filtered
      .slice(0, 12)
      .map(
        (m) => `
      <div class="live-score-match" data-phase="${m.phase}" style="display:flex;justify-content:space-between;align-items:center;padding:0.55rem 0;border-bottom:1px solid var(--border);gap:0.5rem;">
        <span class="live-score-team" style="display:flex;align-items:center;gap:0.4rem;flex:1;">
          ${m.homeLogo ? `<img width="22" height="22" src="${m.homeLogo}" alt="">` : ""}${m.home}
        </span>
        <strong style="min-width:74px;text-align:center;">${m.score} <small style="display:block;font-weight:500;color:var(--accent);font-size:0.72rem;">${m.status}</small></strong>
        <span class="live-score-team" style="display:flex;align-items:center;justify-content:flex-end;gap:0.4rem;flex:1;">
          ${m.away}${m.awayLogo ? `<img width="22" height="22" src="${m.awayLogo}" alt="">` : ""}
        </span>
      </div>
    `
      )
      .join("");
  }

  async function refresh() {
    const statusEl = document.getElementById("live-scores-status");
    try {
      const res = await fetch("/api/live-scores");
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.matches)) {
        matches = data.matches;
        if (statusEl) {
          statusEl.textContent = `Güncellendi: ${new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}`;
        }
        render();
      }
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    const filters = document.getElementById("live-scores-filters");
    if (filters) {
      filters.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-phase]");
        if (!btn) return;
        filters.querySelectorAll("button").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        phaseFilter = btn.dataset.phase;
        render();
      });
    }

    const refreshBtn = document.getElementById("live-scores-refresh");
    if (refreshBtn) refreshBtn.addEventListener("click", refresh);

    refresh();
  });
})();
