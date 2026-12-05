import { cors } from "./_github.js";

const GIST_FILE = "justalink.json";

async function gh(token, path, init = {}) {
  const r = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "User-Agent": "JustALink",
    },
  });
  const body = r.status === 204 ? null : await r.json().catch(() => null);
  return { status: r.status, body };
}

// POST /api/save  { token, data }
// Creates or updates the signed-in user's JustALink gist.
// Ownership is enforced by GitHub: only the account that owns the token can
// write the gist, so a username can never be claimed by someone else.
export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== "POST") return res.status(405).end();

  const token = req.body?.token;
  const data = req.body?.data;
  if (typeof token !== "string" || !token || typeof data !== "object" || data === null) {
    return res.status(400).json({ error: "bad_request" });
  }

  const who = await gh(token, "/user");
  if (who.status !== 200) return res.status(401).json({ error: "auth" });
  const login = who.body.login;

  const list = await gh(token, "/gists?per_page=100");
  const existing = (list.body || []).find((g) => g.files && g.files[GIST_FILE]);
  const files = { [GIST_FILE]: { content: JSON.stringify(data) } };

  if (existing) {
    const upd = await gh(token, `/gists/${existing.id}`, { method: "PATCH", body: JSON.stringify({ files }) });
    if (upd.status !== 200) return res.status(502).json({ error: "save_failed" });
    return res.status(200).json({ login, updated: true });
  }

  const create = await gh(token, "/gists", {
    method: "POST",
    body: JSON.stringify({ description: "JustALink profile", public: true, files }),
  });
  if (create.status !== 201) return res.status(502).json({ error: "save_failed" });
  res.status(200).json({ login, updated: false });
}
