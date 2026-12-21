export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const skey = String(req.query?.skey || "").trim();
  if (!skey) {
    return res.status(400).json({ error: "Missing skey query parameter" });
  }

  try {
    const upstream = `https://dorar.net/dorar_api.json?skey=${encodeURIComponent(skey)}`;
    const response = await fetch(upstream, {
      headers: {
        "Accept": "application/json, text/plain, */*",
        "User-Agent": "ManaratAlMarifah/1.0"
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "Upstream Dorar API error" });
    }

    const text = await response.text();
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).send(text);
  } catch (err) {
    return res.status(502).json({ error: "Failed to reach dorar.net", detail: err.message });
  }
}
