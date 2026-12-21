<div align="center">

<a href="https://www.manishagrawal.com.np">
  <img src="site/assets/og.jpg" alt="Manish Agrawal — I build apps people use every day." width="100%" />
</a>

<h1>Manish Agrawal · Portfolio</h1>

<p><b>A hand-built portfolio for a Senior Mobile &amp; Software Developer.</b><br />
No framework, no build step. Just HTML, CSS, vanilla JavaScript and raw WebGL.</p>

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
</p>

<p>
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-project-structure">Structure</a> ·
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
- **Self-hosted** fonts, icons and libraries. The only outside requests are analytics events and contact-form messages.
- **Strict CSP** with no inline scripts or styles; the 404 page uses hashes.
- HSTS, `X-Frame-Options`, `nosniff` and a tight `Permissions-Policy`.
- **Cookie-free** analytics that also counts contact taps (WhatsApp, email, call, résumé).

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

### 🤖 "Ask about me" chat
- Answers questions about Manish's work, skills and products, right in the browser.
- No server and no API key: it matches the question against a built-in résumé knowledge base.
- Questions it can't answer can be sent to Manish by WhatsApp or email in one tap.
- Sanitised output, links limited to an allowlist, history kept only in the visitor's browser.

</td>
<td width="50%" valign="top">

### ✍️ Blog
- Static article pages with copy buttons on code, stacked tables on phones and print styles.
- Posts: [Google Play trader status](https://www.manishagrawal.com.np/blog/google-play-trader-status-address/) and [.com.np domain to Vercel with Cloudflare DNS](https://www.manishagrawal.com.np/blog/com-np-domain-vercel-cloudflare/).

</td>
</tr>
</table>

<br />

## 🗂 Project structure

```text
.
├── .github/workflows/pages.yml   # Publishes site/ to GitHub Pages on push to main
├── tools/contact-sheet.gs        # Google Apps Script behind the contact form
├── tests/                        # node --test
└── site/                         # Everything that gets deployed
    ├── index.html                # The portfolio (single page)
    ├── styles.css                # All portfolio styles and design tokens
    ├── 404.html                  # Self-contained error page (CSP hashes)
    ├── js/
    │   ├── main.js               # Loader, Lenis, reveals, nav, cursor, contact form
    │   ├── hero-gl.js            # Liquid-glass hero shader (raw WebGL)
    │   ├── ripple.js             # Ripple effect on app screenshots (WebGL)
    │   ├── analytics.js          # Umami analytics and contact-tap events
    │   └── chat.js               # "Ask about me" widget and built-in résumé engine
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

## 🚀 Deployment

Pushing to `main` deploys the site to both hosts automatically whenever something in `site/` changes.

| Host | URL | How it deploys |
| --- | --- | --- |
| **Vercel** (primary) | [www.manishagrawal.com.np](https://www.manishagrawal.com.np) | Git-connected, Root Directory `site`. Other branches get preview URLs; commits that don't touch `site/` are skipped. |
| **GitHub Pages** (mirror) | [manish-brt.github.io/m4n15h](https://manish-brt.github.io/m4n15h/) | [`pages.yml`](.github/workflows/pages.yml) copies `site/` to `gh-pages`, leaving out Vercel-only files. |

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

## 📈 Analytics and contact form

- **Umami** counts visits and contact taps, only on the real domain. Reports are at [cloud.umami.is](https://cloud.umami.is); the Website ID is `UMAMI_ID` in `site/js/analytics.js`.
- **The contact form** saves to a Google Sheet and sends an email, up to 4 messages an hour (Gmail allows 100 script emails a day). Its script is `tools/contact-sheet.gs` (setup steps at the top) and its `/exec` URL is `CONTACT_ENDPOINT` in `site/js/main.js`. Editing the file here changes nothing until you paste it into Apps Script and deploy a new version.

To see which application or proposal brought a visit, share a coded link such as `https://www.manishagrawal.com.np/?utm_source=apply&utm_campaign=p07` and keep a private list of who each code is for. Never put a person's name in the link.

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
- **Chat answers live in `site/js/chat.js`** (the `KB` list). When a fact changes on the page, update it there and in `llms.txt` too, then run `node --test` from the repo root to check the chat still answers correctly.
- **Cache-busting.** After changing a CSS, JS or icon file, update the `?v=` stamp in `index.html` (search for the current value and replace all).
- **Use the `www` URL for absolute links** (canonical, OG, sitemap, llms.txt).
- **Secrets stay local.** `.env*` and `.vercel/` are git-ignored and excluded from deploys.

<br />

<div align="center">

**Designed and built by hand by [Manish Agrawal](https://www.manishagrawal.com.np)**

[Portfolio](https://www.manishagrawal.com.np) · [GitHub](https://github.com/manish-brt) · [LinkedIn](https://www.linkedin.com/in/manish-agrawal/) · [Stack Overflow](https://stackoverflow.com/users/12272522/manish)

<sub>© 2026 Manish Agrawal. All rights reserved.</sub>

</div>
