// TRİBÜN — standings.js
// Güncel puan durumu (/api/standings) ve lig sekmeleri

(function () {
  const STANDING_LEAGUES = [
    { code: "tur.1", label: "Süper Lig" },
    { code: "eng.1", label: "Premier Lig" },
    { code: "esp.1", label: "La Liga" },
    { code: "ita.1", label: "Serie A" },
    { code: "ger.1", label: "Bundesliga" }
  ];

  let showAll = false;
  let currentRows = [];
  let currentLeague = "tur.1";

  function renderTable() {
    const tbody = document.getElementById("standings-rows");
    const centerGroups = document.getElementById("center-table-groups");
    const visible = showAll ? currentRows : currentRows.slice(0, 8);

    const rowsHtml = visible
      .map(
        (r) => `
      <tr>
        <td>${r.rank}</td>
        <th scope="row">
          ${r.logo ? `<img src="${r.logo}" alt="" width="18" height="18" loading="lazy">` : ""}
          ${r.team}
        </th>
        <td>${r.played}</td>
        <td>${r.won}</td>
        <td>${r.drawn}</td>
        <td>${r.lost}</td>
        <td>${r.gd > 0 ? `+${r.gd}` : r.gd}</td>
        <td><strong>${r.points}</strong></td>
      </tr>
    `
      )
      .join("");

    if (tbody) tbody.innerHTML = rowsHtml;

    if (centerGroups && currentRows.length) {
      const tpl = document.getElementById("center-table-template");
      if (tpl) {
        centerGroups.innerHTML = "";
        const clone = tpl.content.cloneNode(true);
        clone.querySelector("tbody").innerHTML = currentRows
          .slice(0, 10)
          .map(
            (r) => `
          <tr>
            <td>${r.rank}</td>
            <th scope="row">${r.logo ? `<img src="${r.logo}" alt="" width="18" height="18" loading="lazy">` : ""}${r.team}</th>
            <td>${r.played}</td>
            <td>${r.won}</td>
            <td>${r.drawn}</td>
            <td>${r.lost}</td>
            <td>${r.gd > 0 ? `+${r.gd}` : r.gd}</td>
            <td><strong>${r.points}</strong></td>
          </tr>`
          )
          .join("");
        centerGroups.appendChild(clone);
      }
    }
  }

  async function loadStandings(leagueCode) {
    currentLeague = leagueCode;
    const caption = document.getElementById("center-table-caption");
    if (caption) caption.textContent = "Puan durumu yükleniyor…";

    try {
      const res = await fetch(`/api/standings?league=${encodeURIComponent(leagueCode)}`);
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.rows)) {
        currentRows = data.rows;
        if (caption) caption.textContent = `${data.leagueName} · Güncel tablo`;
        renderTable();
      }
    } catch (_) {
      if (caption) caption.textContent = "Puan durumu şu an alınamıyor.";
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.getElementById("standings-tabs");
    if (tabs) {
      tabs.innerHTML = STANDING_LEAGUES.map(
        (lg, i) =>
          `<button type="button" data-standing-league="${lg.code}" aria-pressed="${i === 0}">${lg.label}</button>`
      ).join("");

      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-standing-league]");
        if (!btn) return;
        tabs.querySelectorAll("button").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        loadStandings(btn.dataset.standingLeague);
      });
    }

    const toggle = document.getElementById("standings-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        showAll = !showAll;
        toggle.setAttribute("aria-expanded", String(showAll));
        toggle.textContent = showAll ? "İlk 8 takımı göster" : "Tüm takımları göster";
        renderTable();
      });
    }

    loadStandings(currentLeague);
  });
})();
