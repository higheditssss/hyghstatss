# HighStats — Kick Live Follower Counter

## Deploy pe Vercel (gratuit, 2 minute)

1. Mergi la **vercel.com** → Log in cu GitHub
2. Click **"Add New Project"** → **"Import Git Repository"**
   - SAU drag & drop folderul `highstats` direct pe vercel.com/new
3. Lasă toate setările default → click **Deploy**
4. Gata! Site-ul tău va fi la `https://highstats-xyz.vercel.com`

## Structura proiectului

```
highstats/
├── api/
│   └── kick.js          ← Edge Function (proxy pentru Kick API)
├── public/
│   └── index.html       ← Site-ul principal
├── package.json
└── vercel.json
```

## De ce e nevoie de Vercel?

Kick.com are Cloudflare protection care blochează orice request din browser direct
sau prin proxy-uri publice. Edge Function-ul nostru face requestul server-side
cu headerele corecte de browser, ocolind protecția.

## OBS Overlay

1. Caută un streamer pe site
2. Click **OBS OVERLAY** sub followers counter
3. Copiază URL-ul generat
4. În OBS: Add Source → Browser → paste URL → Width: 300, Height: 80
5. Enable "Allow transparency"
