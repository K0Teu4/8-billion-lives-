# 8 Billion Lives

An international interactive life simulator. Step into an ordinary day in someone else's life.

## Product principles
- Fictional characters in grounded contemporary settings; stories are not presented as documentary accounts.
- Ordinary constraints and trade-offs, not hero narratives.
- Choices change the route through a day, not only a score.
- English and Russian story content.
- No account, tracking profile, or personal data collection in this prototype.

## Current stories
- Marta Silva — hotel front-desk clerk, Lisbon, Portugal.
- Aarav Mehta — junior quality analyst, Mumbai, India.
- Camila Rocha — freelance illustrator, Recife, Brazil.

Each story contains branching moments, decisions with consequences, and a short recap. The simulation tracks cash, energy, time pressure, and trust. Currency is displayed in the character's local unit.

## Stack
React 18, TypeScript, Vite, Vitest, lucide-react.

## Local development
```bash
npm install
npm run dev
npm test
npm run build
```

## GitHub Pages deployment
In repository Settings → Pages, set **Build and deployment → Source** to **GitHub Actions** (not Deploy from a branch). The workflow in `.github/workflows/deploy.yml` builds the Vite app and publishes the `dist` directory. The source-branch option publishes the repository root, which contains the Vite entry point rather than the compiled application and will show a blank page.

Expected URL: https://k0teu4.github.io/8-billion-lives-/

## Development checks
The CI workflow runs the simulation tests and a TypeScript/Vite production build on every push and pull request.
