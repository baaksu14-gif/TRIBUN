// Vercel Serverless Function: /api/standings
// Fetches live league standings from ESPN public API with 5-minute edge cache.

const LEAGUE_MAP = {
  "tur.1": "Trendyol Süper Lig",
  "eng.1": "Premier Lig",
  "esp.1": "La Liga",
  "ita.1": "Serie A",
  "ger.1": "Bundesliga",
  "fra.1": "Ligue 1"
};

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");

  const league = req.query?.league || "tur.1";
  const leagueName = LEAGUE_MAP[league] || "Trendyol Süper Lig";

  try {
    const url = `https://site.api.espn.com/apis/v2/sports/soccer/${encodeURIComponent(league)}/standings`;
    const r = await fetch(url);
    if (!r.ok) {
      return res.status(r.status).json({ error: "Puan durumu alınamadı" });
    }
    const data = await r.json();
    const entries = data.children?.[0]?.standings?.entries || [];

    const rows = entries.map((entry, index) => {
      const getStat = (name) => {
        const s = entry.stats?.find((x) => x.name === name);
        return s ? s.value : 0;
      };
      return {
        rank: getStat("rank") || index + 1,
        team: entry.team?.shortDisplayName || entry.team?.displayName || "",
        logo: entry.team?.logos?.[0]?.href || "",
        played: getStat("gamesPlayed"),
        won: getStat("wins"),
        drawn: getStat("ties"),
        lost: getStat("losses"),
        gd: getStat("pointDifferential"),
        points: getStat("points")
      };
    });

    return res.status(200).json({
      league,
      leagueName,
      updatedAt: new Date().toISOString(),
      rows
    });
  } catch (err) {
    return res.status(500).json({ error: "Puan durumu alınamadı", detail: err.message });
  }
}
