export default async function handler(req, res) {
  const { path, ...params } = req.query;

  if (!/^\/(search\/movie|movie\/\d+)$/.test(path)) {
    return res.status(400).json({ error: "invalid path" });
  }

  const url = new URL(`https://api.themoviedb.org/3${path}`);
  url.search = new URLSearchParams(params).toString();

  const tmdbRes = await fetch(url, {
    headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}` },
  });

  const data = await tmdbRes.json();
  res.status(tmdbRes.status).json(data);
}
