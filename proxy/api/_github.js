// JustALink auth proxy — shared helpers.
// Deploy this folder as its own Vercel project (root directory: justalink/proxy).
//
// Required Vercel environment variables:
//   JUSTALINK_CLIENT_ID  — the GitHub OAuth App Client ID (Device Flow enabled)
//   GITHUB_TOKEN         — optional but recommended: a token used to read public
//                          gists at 5000 req/h instead of 60 req/h (anonymous)
//   ALLOWED_ORIGINS      — optional: comma separated origins (defaults below)
export const CLIENT_ID = process.env.JUSTALINK_CLIENT_ID || "";
export const SERVER_TOKEN = process.env.GITHUB_TOKEN || "";

const ORIGINS = (
  process.env.ALLOWED_ORIGINS ||
  "https://am-abdulmueed.me,https://am-abdulmueed.github.io,http://localhost:5230,http://localhost:5500,http://localhost:8080,http://127.0.0.1:5500"
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

// A request origin is allowed when it is whitelisted, is the "null" origin
// (pages opened via file://), or is any localhost/127.0.0.1 dev server.
function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ORIGINS.includes(origin)) return true;
  if (origin === "null") return true;
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

// Applies CORS headers and short-circuits OPTIONS requests.
// Returns true when the request has been fully handled.
export function cors(req, res, methods = "POST, OPTIONS") {
  const origin = req.headers.origin;
  if (isAllowedOrigin(origin)) res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", methods);
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return true;
  }
  return false;
}

// Forwards a device-flow request to GitHub, injecting the client id.
export async function forward(res, url, body) {
  if (!CLIENT_ID) return res.status(500).json({ error: "server_misconfigured" });
  const r = await fetch(url, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: CLIENT_ID, ...body }),
  });
  res.status(r.status).json(await r.json());
}
