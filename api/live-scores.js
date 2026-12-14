// Vercel Serverless Function: /api/live-scores
// Fetches real-time soccer & basketball scoreboards from ESPN public API with 30s edge cache.

const SOCCER_LEAGUES = [
  { code: "tur.1", name: "Trendyol Süper Lig" },
  { code: "eng.1", name: "Premier Lig" },
  { code: "esp.1", name: "La Liga" },
  { code: "ita.1", name: "Serie A" },
  { code: "ger.1", name: "Bundesliga" },
  { code: "fra.1", name: "Ligue 1" },
  { code: "uefa.champions", name: "Şampiyonlar Ligi" }
];

function mapEvent(ev, leagueName, leagueCode) {
  const comp = ev.competitions && ev.competitions[0];
  if (!comp) return null;

  const home = comp.competitors.find((c) => c.homeAway === "home") || comp.competitors[0];
  const away = comp.competitors.find((c) => c.homeAway === "away") || comp.competitors[1];
  if (!home || !away) return null;

  const state = comp.status?.type?.state || "pre";
  const detail = comp.status?.type?.shortDetail || "";
  let phase = "scheduled";
  if (state === "in") phase = "live";
  else if (state === "post") phase = "final";

  const dateObj = new Date(ev.date);
  const dateStr = dateObj.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
    timeZone: "Europe/Istanbul"
  });
  const timeStr = dateObj.toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Istanbul"
  });

  const homeScore = home.score ?? "0";
  const awayScore = away.score ?? "0";
  const score = phase === "scheduled" ? `–` : `${homeScore} - ${awayScore}`;
  const statusText =
    phase === "live"
      ? `Canlı · ${detail || comp.status?.displayClock || ""}`.trim()
      : phase === "final"
        ? detail || "MS"
        : timeStr;

  const mapForm = (formStr) => {
    if (!formStr) return [];
    return formStr
      .slice(-5)
      .split("")
      .map((ch) => (ch === "W" ? "G" : ch === "D" ? "B" : "M"));
  };

  return {
    id: ev.id,
    leagueCode,
    league: leagueName,
    date: dateStr,
    kickoff: ev.date,
    phase,
    status: statusText,
    score,
    home: home.team?.shortDisplayName || home.team?.displayName || "Ev Sahibi",
    away: away.team?.shortDisplayName || away.team?.displayName || "Deplasman",
    homeLogo: home.team?.logo || "",
    awayLogo: away.team?.logo || "",
    homeForm: mapForm(home.form),
    awayForm: mapForm(away.form),
    url: ev.links?.[0]?.href || ""
  };
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=60");

  const sport = req.query?.sport || "soccer";

  try {
    if (sport === "basketball") {
      const url = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard";
      const r = await fetch(url);
      const data = await r.json();
      const matches = (data.events || [])
        .map((ev) => mapEvent(ev, "NBA", "nba"))
        .filter(Boolean);
      return res.status(200).json({ updatedAt: new Date().toISOString(), matches });
    }

    const results = await Promise.allSettled(
      SOCCER_LEAGUES.map(async (lg) => {
        const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${lg.code}/scoreboard`;
        const r = await fetch(url);
        if (!r.ok) return [];
        const data = await r.json();
        return (data.events || []).map((ev) => mapEvent(ev, lg.name, lg.code)).filter(Boolean);
      })
    );

    const matches = results
      .filter((r) => r.status === "fulfilled")
      .flatMap((r) => r.value)
      .sort((a, b) => {
        const order = { live: 0, scheduled: 1, final: 2 };
        return (order[a.phase] ?? 3) - (order[b.phase] ?? 3);
      });

    return res.status(200).json({
      updatedAt: new Date().toISOString(),
      matches
    });
  } catch (err) {
    return res.status(500).json({ error: "Veri alınamadı", detail: err.message });
  }
}
