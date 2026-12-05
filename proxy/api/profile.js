import { cors, SERVER_TOKEN } from "./_github.js";

const GIST_FILE = "justalink.json";

async function gh(path) {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "JustALink" };
  if (SERVER_TOKEN) headers.Authorization = `Bearer ${SERVER_TOKEN}`;
  const r = await fetch(`https://api.github.com${path}`, { headers });
  return { status: r.status, body: await r.json().catch(() => null) };
}

// GET /api/profile?user=<login>
// Resolves a published JustALink profile from the user's public gist.
export default async function handler(req, res) {
  if (cors(req, res, "GET, OPTIONS")) return;
  if (req.method !== "GET") return res.status(405).end();

  const user = String(req.query.user || "").trim();
  if (!/^[A-Za-z0-9-]{1,39}$/.test(user)) return res.status(400).json({ error: "bad_user" });

  const list = await gh(`/users/${user}/gists?per_page=100`);
  if (list.status === 404) return res.status(404).json({ error: "not_found" });
  if (list.status !== 200) return res.status(502).json({ error: "github_failed" });

  const gist = (list.body || []).find((g) => g.files && g.files[GIST_FILE]);
  if (!gist) return res.status(404).json({ error: "not_found" });

  const full = await gh(`/gists/${gist.id}`);
  if (full.status !== 200) return res.status(502).json({ error: "github_failed" });

  const file = full.body.files && full.body.files[GIST_FILE];
  if (!file) return res.status(404).json({ error: "not_found" });

  let content = file.content;
  if (file.truncated && file.raw_url) {
    const raw = await fetch(file.raw_url);
    content = await raw.text();
  }

  let data = null;
  try {
    data = JSON.parse(content);
  } catch {
    return res.status(422).json({ error: "corrupt" });
  }
  res.status(200).json({ login: user, data });
}
