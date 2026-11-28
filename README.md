# Archival & Quill Studio

A static marketing site for a custom printing studio — notebooks, planners, desk calendars,
sublimation t-shirts, mugs, tumblers and tote bags.

Built as plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, no framework.
Open `site/index.html` in a browser and it just works.

---

## Project structure

```
.
├── index.html          # (not used — the site lives in /site)
├── render.yaml         # Render Blueprint: one-click static site config
├── .gitignore
└── site/
    ├── index.html      # the whole page
    ├── styles.css      # design tokens + all styling (~21 sections)
    ├── script.js       # nav, scroll reveal, lightbox, FAQ, form
    ├── 404.html        # branded not-found page
    └── assets/         # logo + optimized product imagery (~2.7 MB total)
```

---

## 1. Push it to GitHub

If you haven't already, create an empty repository on GitHub first
(**github.com → New repository → name it `archival-and-quill` → do *not* add a README**).
Then, from this folder:

```bash
git init
git add .
git commit -m "Initial commit: Archival & Quill Studio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/archival-and-quill.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

**Using SSH instead of HTTPS?** Swap the remote line for:

```bash
git remote add origin git@github.com:YOUR-USERNAME/archival-and-quill.git
```

**Already have a repo?** Just run `git add . && git commit -m "Update site" && git push`.

---

## 2. Deploy on Render

Render's **Static Site** service is free for this kind of site, gives you HTTPS
automatically, and redeploys every time you push to `main`.

### Option A — Blueprint (fastest, uses `render.yaml`)

1. Go to [dashboard.render.com](https://dashboard.render.com) and sign in with GitHub.
2. Click **New → Blueprint**.
3. Pick your `archival-and-quill` repository and click **Connect**.
4. Render reads `render.yaml` and shows the service it will create. Click **Apply**.
5. Wait ~30 seconds. Your site is live at `https://archival-and-quill.onrender.com`.

### Option B — Manual (if you'd rather click through the settings)

1. **New → Static Site**.
2. Connect the repository.
3. Fill in:
   - **Name:** `archival-and-quill` (this becomes your subdomain)
   - **Branch:** `main`
   - **Build Command:** leave **empty**
   - **Publish Directory:** `site`
4. Click **Create Static Site**.

The Publish Directory is the only setting that matters. It must be `site`, because
that's the folder containing `index.html`.

---

## 3. Updating the site later

```bash
# edit files, then:
git add .
git commit -m "Update pricing"
git push
```

Render watches the branch and redeploys automatically in under a minute.

---

## 4. Custom domain

1. In Render: your service → **Settings → Custom Domains → Add Custom Domain**.
2. Enter your domain (e.g. `archivalandquill.studio`).
3. Render gives you a CNAME (for `www`) and/or an A record / ALIAS (for the apex).
   Add those at your registrar (Namecheap, GoDaddy, Cloudflare, etc.).
4. Wait for DNS to propagate — usually minutes, occasionally a few hours.
   Render issues a free TLS certificate automatically once it verifies the domain.

If you use Cloudflare, set the DNS record to **DNS only** (grey cloud) until Render
has issued the certificate, otherwise verification can fail.

---

## 5. Before you go live — replace the placeholders

These are invented details that need your real information:

| What | Where |
| --- | --- |
| Email `hello@archivalandquill.studio` | `site/index.html` (form + footer) and `site/script.js` (mailto) |
| Phone `+63 917 000 0000` | `site/index.html` (contact section + footer) |
| Location `Metro Manila, Philippines` | `site/index.html` |
| Hours `Mon–Sat, 9AM–6PM` | `site/index.html` |
| Prices (₱280, ₱350, ₱390, ₱250, ₱220) | `site/index.html`, collection cards |
| Social links (`href="#"`) | `site/index.html`, footer |

Quick way to find them all:

```bash
grep -n "hello@archivalandquill\|917 000\|Metro Manila\|₱" site/index.html site/script.js
```

Also update the Open Graph image to an absolute URL once you know your domain,
so link previews work on Facebook and Messenger:

```html
<meta property="og:image" content="https://your-domain.com/assets/hero.jpg">
```

---

## 6. How the order form works

There is no backend. On submit, `script.js` validates the fields and then opens the
visitor's email client with a pre-filled message addressed to your inbox. That means
zero hosting cost and no spam database — but it depends on the visitor having a mail
app configured.

If you'd rather receive submissions reliably, swap the `mailto:` hand-off in
`script.js` for a form service. Any of these work with a static site and a free tier:

- **Formspree** — change the `<form>` to `action="https://formspree.io/f/YOUR_ID" method="POST"`
- **Netlify Forms** — free if you host on Netlify instead of Render
- **Web3Forms** — no account needed beyond an access key
- **Google Forms / Sheets** — via an Apps Script endpoint

---

## Alternative hosts

The site is portable — any static host will serve it:

- **GitHub Pages** — Settings → Pages → Source: `main`, folder `/site`
- **Netlify** — build command empty, publish directory `site`
- **Cloudflare Pages** — same two settings
- **Vercel** — framework preset "Other", output directory `site`

---

## Credits

Photography is AI-generated placeholder imagery styled to match the brand palette.
Replace `site/assets/*.jpg` with real product photos when you have them — keep the
same filenames and nothing else needs to change.

© Archival & Quill Studio
