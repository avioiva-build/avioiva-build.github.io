# AVIOIVA — Official Website

Static, bilingual (English / বাংলা) website for **AVIOIVA** — an independent
digital & creative studio founded by **M. Shibli Noman**.

Built with plain **HTML + CSS + JavaScript**. No build step, no framework,
no dependencies — perfect for GitHub Pages.

## Pages

Home · About · Products · Creative Studio · Projects · Journal · Contact · Privacy (+ 404)

## Deploy to GitHub Pages — step by step

### 1. Create the repository

1. Sign in at <https://github.com> (free account if you don't have one).
2. Click the **+** icon (top right) → **New repository**.
3. Name it e.g. `avioiva-website`.
4. Set visibility to **Public** (required for free GitHub Pages).
5. Do **not** tick "Add a README" — this project already has one.
6. Click **Create repository**.

### 2. Push these files

Install Git if needed: <https://git-scm.com/downloads>.
Unzip the project, open a terminal **inside the unzipped folder**, then run:

```bash
git init
git add .
git commit -m "AVIOIVA website"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/avioiva-website.git
git push -u origin main
```

Replace `<YOUR-USERNAME>` with your GitHub username.
When asked for a password, use a **Personal Access Token**
(GitHub → Settings → Developer settings → Personal access tokens) —
account passwords are not accepted here anymore.

**No terminal?** On the empty repository page, click the link
*"uploading an existing file"*, drag in the **contents** of the unzipped
folder (not the folder itself), and click **Commit changes**.

### 3. Turn on GitHub Pages

1. In your repository, open **Settings → Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: `main` — Folder: `/ (root)` → click **Save**.
4. Wait 1–2 minutes, then open:

   `https://<YOUR-USERNAME>.github.io/avioiva-website/`

### 4. Custom domain (optional)

**Settings → Pages → Custom domain** → enter e.g. `avioiva.com`, then add
the DNS records GitHub shows you. Tick **Enforce HTTPS** once verified.

## Things to replace

- **Email** — `hello@avioiva.com` is a placeholder. Search for it in
  `contact.html`, `privacy.html` and every page's footer, and use your real inbox.
- **Journal entries** — the three posts in `journal.html` are sample
  placeholders; replace titles, dates and excerpts with your own.
- **Product availability** — "In active development" chips on
  `products.html` / `projects.html` can be updated when MOVIIEA, MUSIIEA,
  DOCIIEA or FINANCIIEA launch.

## Editing content

- Each text element carries `data-en="..."` and `data-bn="..."` attributes.
  Edit **both** to keep the language switcher complete (inner text = English fallback).
- Styles: `css/style.css` — language switcher / mobile menu: `js/main.js`.
- Test locally by simply opening `index.html` in a browser.

## License

© AVIOIVA / M. Shibli Noman. All rights reserved.
(Add an MIT `LICENSE` file if you want others to reuse the code.)

---

*Independent by nature. Thoughtful by design.*
