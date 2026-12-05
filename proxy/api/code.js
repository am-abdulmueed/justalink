import { cors, forward } from "./_github.js";

// Starts the GitHub device flow, requesting the `gist` scope (needed to save
// the profile as a gist owned by the signed-in user).
export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== "POST") return res.status(405).end();
  await forward(res, "https://github.com/login/device/code", { scope: "gist" });
}
