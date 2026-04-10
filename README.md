# Armada Network Site

Next.js 14 App Router project wrapping the Armada Network homepage component.
Built for a Vercel staging preview at `armada-network-site.vercel.app` before
the real launch on www.armadanetwork.org.

## Local run

```bash
cd site
npm install
npm run dev
```

Open http://localhost:3000.

## Project layout

```
site/
  app/
    layout.tsx        Root HTML shell, metadata, OG tags
    page.tsx          Renders <ArmadaHomepage />
    globals.css       Tailwind base + body reset
  components/
    ArmadaHomepage.jsx   The homepage component (v3). 'use client' at top.
  tailwind.config.ts     Brand palette: armada.navy / gold / red / paper
  next.config.mjs        Allows Unsplash images until hero is replaced
```

The canonical homepage source still lives one folder up at
`../armada-homepage.jsx`. `components/ArmadaHomepage.jsx` is a copy with
`'use client'` added for Next.js. When the working file changes, re-copy it:

```bash
{ echo "'use client';"; echo ""; cat ../armada-homepage.jsx; } > components/ArmadaHomepage.jsx
```

## Push to GitHub

The repo name is **armada-network-site**. Create an empty repo on GitHub
(under your personal account or the Armada Network org), then:

```bash
cd site
git init
git add .
git commit -m "Initial commit: Armada Network homepage v3"
git branch -M main
git remote add origin https://github.com/<your-username>/armada-network-site.git
git push -u origin main
```

When GitHub prompts for a password, paste a personal access token with `repo`
scope. Rotate the token at github.com/settings/tokens after the push.

## Import to Vercel

1. Go to https://vercel.com/new.
2. Select the `armada-network-site` repo.
3. Framework preset auto-detects as **Next.js**. Leave defaults.
4. Click **Deploy**. First build takes roughly two minutes.
5. Vercel hands you a URL like `armada-network-site.vercel.app` plus a
   per-commit preview URL for every push after this one.

No environment variables are needed for the current mockup.

## Known placeholders (swap before sending the link to donors)

- **Hero image.** Still points to a stock Unsplash photo. Replace with a real
  field photo from Ukraine. Edit `components/ArmadaHomepage.jsx`, search for
  `images.unsplash.com`, and swap the `src`. Move the replacement into
  `public/hero.jpg` and reference `/hero.jpg`.
- **Briefing Room photos.** Three more Unsplash placeholders in the bento grid.
- **Ghost Portal links.** `#/portal/signup/free`, `/monthly`, `/yearly` will
  only open the signup modal once the site is behind Ghost. On Vercel they are
  dead anchors, which is fine for a visual preview.
- **Give / Download Report buttons.** Dead until wired to real URLs.
- **Telegram link.** Already live at https://t.me/armadanetwork.
- **DailyLight devotional content.** Currently hardcoded. The eventual plan
  is to pull from the Ghost API at build time.

## Versioning

Frozen homepage snapshots live next to the working file, one folder up:

- `armada-homepage.v1-gemini-draft.jsx`
- `armada-homepage.v2-claude-faith-voice.jsx`
- `armada-homepage.v3-director-edits.jsx`
- `armada-homepage.jsx` (live working copy, currently v3)

Before any new edit, freeze the current live file as the next `vN` snapshot.
