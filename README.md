<div align="center">

<a href="https://www.manishagrawal.com.np">
  <img src="site/assets/og.jpg" alt="Manish Agrawal — I build apps people use every day." width="100%" />
</a>

<h1>Manish Agrawal · Portfolio</h1>

<p><b>A hand-built portfolio for a Senior Mobile &amp; Software Developer.</b><br />
No framework, no build step, no third-party requests. Just HTML, CSS, vanilla JavaScript and raw WebGL.</p>

<p>
  <a href="https://www.manishagrawal.com.np"><img alt="Live site" src="https://img.shields.io/badge/live-manishagrawal.com.np-2340ff?style=for-the-badge&labelColor=0b0d12" /></a>
  <a href="https://manish-brt.github.io/m4n15h/"><img alt="GitHub Pages mirror" src="https://img.shields.io/badge/mirror-GitHub%20Pages-18c4ff?style=for-the-badge&labelColor=0b0d12" /></a>
</p>

<p>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-0b0d12?style=flat-square&logo=html5&logoColor=E34F26" />
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-0b0d12?style=flat-square&logo=css&logoColor=1572B6" />
  <img alt="JavaScript" src="https://img.shields.io/badge/Vanilla%20JS-0b0d12?style=flat-square&logo=javascript&logoColor=F7DF1E" />
  <img alt="WebGL" src="https://img.shields.io/badge/WebGL-0b0d12?style=flat-square&logo=webgl&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-0b0d12?style=flat-square&logo=vercel&logoColor=white" />
  <img alt="Cloudflare DNS" src="https://img.shields.io/badge/Cloudflare%20DNS-0b0d12?style=flat-square&logo=cloudflare&logoColor=F38020" />
  <img alt="Claude" src="https://img.shields.io/badge/Claude%20chat-0b0d12?style=flat-square&logo=anthropic&logoColor=white" />
</p>

<p>
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-project-structure">Structure</a> ·
  <a href="#-ai-chat-optional">AI chat</a> ·
  <a href="#-deployment">Deployment</a> ·
  <a href="#-writing-a-blog-post">Blog</a>
</p>

</div>

<br />

## ⚡ Quick start

You only need something that can serve a folder. There is nothing to install and nothing to build.

**1. Clone the repo**

```bash
git clone https://github.com/manish-brt/m4n15h.git
```

```bash
cd m4n15h
```

**2. Start a local server** (pick one)

```bash
python3 -m http.server 5280 --directory site
```

```bash
npx serve site -l 5280
```

**3. Open the site**

Go to **http://localhost:5280** in your browser.

> [!TIP]
> Open the page through a server, not by double-clicking `index.html`. The browser blocks the SVG icon sprite, fonts and scripts on `file://` URLs.

<br />

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🎨 Look and motion
- Hero background is a **liquid-glass shader** written in raw WebGL. It renders at reduced resolution and pauses when off-screen.
- **Ripple effect** on the app screenshots, sharing one WebGL context.
- **Lenis** smooth scrolling, scroll reveals, letter-roll buttons and a custom cursor.
- Respects `prefers-reduced-motion` everywhere.

</td>
<td width="50%" valign="top">

### 📱 Built for phones
- Fully responsive from small phones to wide desktops, including **landscape** layouts.
- **Touch targets of 44px or more** on touch screens.
- The chat button shrinks to a small orb as you scroll.
- A smaller hero layout for short screens.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🔒 Private and secure
- **Zero third-party requests.** Fonts, icons and Lenis are all self-hosted.
- **Strict CSP** with no inline scripts or styles; the 404 page uses hashes.
- HSTS, `X-Frame-Options`, `nosniff` and a tight `Permissions-Policy`.
- **Cookie-free** Vercel Web Analytics, so no consent banner is needed.

</td>
<td width="50%" valign="top">

### 🔍 Findable
- Canonical URLs, Open Graph and Twitter cards, plus a share image for every page.
- **JSON-LD** structured data: ProfilePage, Person, BlogPosting, FAQ and Breadcrumbs.
- `sitemap.xml`, `robots.txt` and **`llms.txt`** for AI search tools.
- Verified in Google Search Console and Bing Webmaster Tools.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🤖 "Ask my AI" chat
- Answers questions about Manish's work, skills and products.
- Runs on **Claude** when an API key is set, and falls back to a built-in résumé engine otherwise.
- Sanitised output, links limited to an allowlist, and per-IP rate limiting.

</td>
<td width="50%" valign="top">

### ✍️ Blog
- Static article pages with copy buttons on code, stacked tables on phones and print styles.
- First post: [Connect a .com.np domain to Vercel with Cloudflare DNS](https://www.manishagrawal.com.np/blog/com-np-domain-vercel-cloudflare/).

</td>
</tr>
</table>

<br />

## 🗂 Project structure

```text
.
├── .github/workflows/pages.yml   # Publishes site/ to GitHub Pages on push to main
└── site/                         # Everything that gets deployed
    ├── index.html                # The portfolio (single page)
    ├── styles.css                # All portfolio styles and design tokens
    ├── 404.html                  # Self-contained error page (CSP hashes)
    ├── js/
    │   ├── main.js               # Loader, Lenis, reveals, nav, cursor, analytics
    │   ├── hero-gl.js            # Liquid-glass hero shader (raw WebGL)
    │   ├── ripple.js             # Ripple effect on app screenshots (WebGL)
    │   └── chat.js               # "Ask my AI" widget and built-in résumé engine
    ├── api/chat.js               # Optional serverless Claude backend (Vercel only)
    ├── blog/                     # Blog index, shared blog.css/blog.js, one folder per post
    ├── p/                        # Share-preview pages for SnookBill and MyRentLoop
    ├── assets/                   # Images, icon sprite, résumé PDF, share images
    ├── fonts/                    # Self-hosted Geist and Geist Mono
    ├── vendor/lenis.min.js       # Lenis 1.1.13, self-hosted
    ├── vercel.json               # Security headers and caching rules
    ├── sitemap.xml · robots.txt · llms.txt
    └── .vercelignore             # Keeps README and local env files out of the deploy
```

<br />

## 🤖 AI chat (optional)

Out of the box, the chat answers from a built-in résumé engine. That's what runs on GitHub Pages. To have **Claude** answer instead, the site has to run on Vercel, where `site/api/chat.js` becomes the `/api/chat` endpoint.

**Run it locally with the API**

1. Install the Vercel CLI.

   ```bash
   npm i -g vercel
   ```

2. Put your key in `site/.env.local`. This file is git-ignored; never commit it.

   ```bash
   echo "ANTHROPIC_API_KEY=your-key-here" > site/.env.local
   ```

3. Start the Vercel dev server from `site/`. It serves the pages and the `/api/chat` function together.

   ```bash
   cd site && vercel dev --listen 5280
   ```

| Variable | Required | Default | Purpose |
| --- | :---: | --- | --- |
| `ANTHROPIC_API_KEY` | ✅ | — | Turns on Claude answers in the chat |
| `ANTHROPIC_MODEL` | — | `claude-haiku-5-5` | Overrides the model |

In production, set these under **Vercel → Project → Settings → Environment Variables**.

<br />

## 🚀 Deployment

Pushing to `main` deploys the site to both hosts automatically whenever something in `site/` changes.

| Host | URL | How it deploys |
| --- | --- | --- |
| **Vercel** (primary) | [www.manishagrawal.com.np](https://www.manishagrawal.com.np) | Git-connected, Root Directory `site`. Other branches get preview URLs; commits that don't touch `site/` are skipped. |
| **GitHub Pages** (mirror) | [manish-brt.github.io/m4n15h](https://manish-brt.github.io/m4n15h/) | [`pages.yml`](.github/workflows/pages.yml) copies `site/` to `gh-pages`, leaving out server-only files. |

<details>
<summary><b>Domain and DNS setup</b></summary>

<br />

- The DNS is on **Cloudflare**, with records set to **DNS only** (not proxied) and pointing at Vercel.
- The apex domain and `manishagrawal.vercel.app` **308-redirect** to `www`.
- Vercel issues the TLS certificate (Let's Encrypt).
- Null SPF and DMARC `p=reject` records are set, because the domain sends no email.
- Google Search Console uses a Domain property, verified by a TXT record. Don't delete that record.

The whole setup is written up step by step in the [blog post](https://www.manishagrawal.com.np/blog/com-np-domain-vercel-cloudflare/).

</details>

<details>
<summary><b>Manual deploys</b></summary>

<br />

```bash
cd site && npx vercel deploy --prod
```

For GitHub Pages, run the **Deploy to GitHub Pages** workflow from the Actions tab.

</details>

<br />

## ✍️ Writing a blog post

1. Copy `site/blog/com-np-domain-vercel-cloudflare/` to `site/blog/<your-slug>/`, and edit the content, title, meta tags and JSON-LD.
2. Add a card for it to `site/blog/index.html` and to the `#blog` section of `site/index.html`.
3. Add its URL to `site/sitemap.xml` and `site/llms.txt`.
4. Create a 1200 × 630 share image in `site/assets/`.
5. After deploying, request indexing in Search Console and submit the URL in Bing.

<br />

## 🧭 Guidelines

- **Facts only.** Every claim on the site comes from the résumé or the real product repos. Don't add numbers you can't back up.
- **No inline `<script>` or `style=""`.** The CSP blocks them. Put code in `js/` and styles in `styles.css`.
- **Cache-busting.** After changing a CSS, JS or icon file, update the `?v=` stamp in `index.html` (search for the current value and replace all).
- **Use the `www` URL for absolute links** (canonical, OG, sitemap, llms.txt).
- **Secrets stay local.** `.env*` and `.vercel/` are git-ignored and excluded from deploys.

<br />

<div align="center">

**Designed and built by hand by [Manish Agrawal](https://www.manishagrawal.com.np)**

[Portfolio](https://www.manishagrawal.com.np) · [GitHub](https://github.com/manish-brt) · [LinkedIn](https://www.linkedin.com/in/manish-agrawal/) · [Stack Overflow](https://stackoverflow.com/users/12272522/manish)

<sub>© 2026 Manish Agrawal. All rights reserved.</sub>

</div>
