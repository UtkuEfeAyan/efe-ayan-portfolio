# Efe Ayan Portfolio

Minimal neon portfolio inspired by a clean Home → Technologies → Featured Projects structure.

## Pages

| Path | Description |
|------|-------------|
| `/` | Home - portrait, title, tech logos, featured projects |
| `/about/` | About Me |
| `/projects/` | Main work: Distribute Those Cats, camera installation, evolutionary fish tank |
| `/minis/` | Playable games |
| `/lab/` | Language generator, TouchDesigner, map generator, circle generator, Whirlpool Sun |
| `/contact/` | Contact form |

`/games/` redirects to Minis. `/toys/` redirects to Lab. The language generator is still vendored from [VoicesOfVoid](https://github.com/UtkuEfeAyan/VoicesOfVoid) into `toys/voices-of-void/`.

## Run locally

Node.js 24+:

```bash
npm start
npm run check
```

## GitHub Pages

Deploys from `main` via `.github/workflows/deploy-pages.yml`.

https://utkuefeayan.github.io/efe-ayan-portfolio/
