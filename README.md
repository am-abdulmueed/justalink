# JustALink - The URL is all

JustALink is a serverless "Link-in-bio". Build your profile, sign in with GitHub, and get a clean, shareable link at `https://am-abdulmueed.me/justalink/?username=you`. Your profile is stored in a public Gist owned by your own GitHub account and rendered entirely client-side. 
 
![Screenshot1 ](/assets/screenshot1.jpg)
![Screenshot 2](/assets/screenshot2.jpg)
> Try it out at [https://am-abdulmueed.me/justalink](https://am-abdulmueed.me/justalink?utm_source=readme)

---

## Features

* **Zero-server Architecture:** No central database. Your profile lives in a public GitHub Gist that you own and is rendered entirely client-side.
* **Privacy-First:** No user data is stored on external servers or databases.
* **Themes:** Select from six themes (*Slate Dark*, *Minimal Light*, *Cyber High-Contrast*, *Emerald Solid*, *Berry Violet*, and *Neo Punch*), or make you own!
* **Fully customisable:** All aspects of the page can be easily customised, it's your page - make it your own.
* **Restore profiles:** Load your published profile from your `?username=` link to keep editing without reconstructing it.
* **Your shareable link:** Sign in with GitHub to claim a `?username=you` link. The handle is tied to your account, so it can never be taken by someone else.
* **One-click publish:** Your profile is saved to a public GitHub Gist owned by you and served at your short link.
* **Lightweight & Fast:** Pure client-side execution with zero framework bloat.
* **Professionalism:** Creates pages which can be used for professional purposes too
* **Installable & Offline (PWA):** Install JustALink to your home screen or desktop. A web app manifest plus a service worker cache the app shell, so the builder opens instantly — even without a connection.
* **SEO & Accessibility:** Structured data (JSON-LD), Open Graph / Twitter cards and a canonical URL, plus a keyboard-friendly, screen-reader-friendly UI with a "skip to content" link.

---
## How it works

Traditional bio-link services store user profiles in a central database and assign you an ID. **JustALink** changes this:

1. You customize your bio, links, and design in **Builder Mode**.
2. **Sign in with GitHub** (via the [OAuth Device Flow](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps#device-flow), `gist` scope — no password is ever handled by JustALink) and **Publish**.
3. Your profile is stored as `justalink.json` inside a **public Gist owned by your account**, and your shareable link is `<site>?username=<your-login>`. Anyone opening it renders your profile, served straight from your Gist.

Because only your account can write that Gist, your handle is effectively locked to you — nobody else can claim it.

Only a lightweight serverless proxy is involved (to exchange the device code and to read public Gists with a higher rate limit). It never stores your profile or token.
---

## Bug reports and feature suggestions

If you have encounter any bug or have any suggestions that could make this project better feel free to [open an issue](https://github.com/am-abdulmueed/justalink/issues/new). You can also email me:

[![Email Support](https://img.shields.io/badge/Email-Contact_Me-db4437?style=for-the-badge&labelColor=0d1117&logo=gmail)](mailto:am.abdulmueed5@gmail.com)[![Support via Telegram](https://img.shields.io/badge/Telegram-2AABEE?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/s/pluginstreamofficial)

---

## Support

~I know I have locked some features~. I have kept all features unlocked, without any restrictions. If you like this project or like any of my other works, please consider supporting me. Supporting really helps motivate me to keep creating, maintaining, and improving open-source projects like this. You can support me by starring  my repository on Github, following me on X or Github, or joining my Telegram channel. You can also support me by sharing my work with your friends. Starring the repo or following me doesn't cost you anything but for me it really makes the difference. Every bit of support truly means a lot to me! Thank you. Hope you like my work.

[![Star Repo](https://img.shields.io/badge/Star%20my%20repo-FFE100?style=for-the-badge)](https://github.com/am-abdulmueed/justalink)
[![Follow on Github](https://img.shields.io/badge/Follow%20on%20Github-000000?style=for-the-badge&logo=Github)](https://github.com/am-abdulmueed)
[![Join on Telegram](https://img.shields.io/badge/Join-2AABEE?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/s/pluginstreamofficial)
---

## Tech Stack

* **Frontend Core:** HTML5, Vanilla JavaScript (ES6+)
* **Styling:** CSS3, Tailwind CSS (via CDN - solid color utilities only)
* **Architecture:** Client-side Single Page Application (SPA)
* **PWA:** Web app manifest + service worker (installable, offline app shell)
* **Data & Storage:** Zero-Database / Serverless (Profile persisted as JSON in the owner's public GitHub Gist)
* **Auth:** GitHub OAuth Device Flow (`gist` scope) for claiming your short link
* **Persistence:** One public GitHub Gist (`justalink.json`) per signed-in user
* **Proxy:** Vercel serverless functions (device-code exchange + public Gist reads)
* **Deployment:** GitHub Pages (Static Hosting)

---

## How to Run Locally

You can run JustALink using any standard HTTP web server, e.g.:

```bash
# Using Python builtin HTTP server
python3 -m http.server 8080

# Or using Node.js npx serve
npx serve .
```

Then open `http://localhost:8080` in your browser.

## Self-hosting the auth proxy

The optional GitHub sign-in / publishing features talk to a small serverless proxy
(`proxy/api/*`), meant to be deployed as its own Vercel project (Vercel **Root Directory**: `proxy`).

Set these Vercel environment variables:

| Variable | Required | Purpose |
| --- | --- | --- |
| `JUSTALINK_CLIENT_ID` | yes | GitHub OAuth App Client ID (with **Device Flow** enabled) |
| `GITHUB_TOKEN` | no | Reads public Gists at 5000 req/h instead of 60 req/h |
| `ALLOWED_ORIGINS` | no | Comma-separated origins; defaults to the production domain + localhost |

Endpoints: `POST /api/code`, `POST /api/token`, `POST /api/save`, `GET /api/profile?user=<login>`.

Point the frontend at your own proxy by editing `JUSTALINK_PROXY` / `JUSTALINK_SITE` at the top of `app.js`.

## Contributing

Contributions are welcome! Whether it's fixing a UI bug, improving the builder experience, or suggesting new profile blocks:

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. ​Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request

---

## Disclaimer and Privacy

**JustALink keeps no central database.** Your profile lives in a public GitHub Gist owned by your own account. The only server involved is a lightweight, stateless proxy that exchanges the GitHub device code and reads public Gists — it never stores your profile or token.

* **Publishing:** When you sign in and publish, your profile is stored in a **public GitHub Gist owned by your account**. It is readable by anyone with the link and lives in your own GitHub account — not on any JustALink server.
* **Zero Visibility:** I have absolutely no way to see, track, or moderate the links, bios, or profiles you create. 
* **User Responsibility:** You are solely responsible for the content you generate and share using this tool. I am not liable for any misuse of JustALink or the content hosted within user-generated URLs.
* **AI Disclaimer:** Codebase and documentation is created with the assistance of ai.
* **Analytics:** The project uses privacy-friendly Umami Analytics. This is strictly configured to capture anonymous data, aggregate counts (like total page visits), and all URL hashes are actively stripped. I do not track individuals nor have access to unique hashes created by you—the only reason to implement is watching the overall usage numbers go up just genuinely motivates me to keep maintaining and improving the project!


---
## License & Credits

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
<div align="center"> 
<b>Built with ❤️ by <a href="https://github.com/am-abdulmueed">Abdul Mueed</a></b>
</div>

[![GitGem](https://gitgem.org/api/badge/github/am-abdulmueed/justalink.svg)](https://gitgem.org/github/am-abdulmueed/justalink)
