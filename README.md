# my-card-app

Credit card origination workbench for a Nordic retail bank (Denmark first), in English and Danish.

| Route | Screen |
| --- | --- |
| `/` | End-to-end journey: principles, service blueprint, decision routes and rules |
| `/advisor` | Advisor workbench: queue, case summary, KYC, income, budget, checklist, recommendation |
| `/credit` | Credit decision: score band, policy checks, decision log, mandate-aware decision panel |
| `/fulfilment` | Back office: fulfilment steps, agreement check, account and card setup, exceptions |

## Run

```bash
npm install
npm run dev
```

## Structure

- `src/components/` shared UI: `AppShell` (workbench top bar), `LangToggle`, and `Panel`, `Chip`, `KV`, `Fact`, `Check` in `ui.tsx`
- `src/content/` all on-screen copy per page, in `en` and `da`
- `src/pages/` one component per screen
- `src/i18n.tsx` language context (saved in `localStorage`) and DKK / number formatting
- `src/styles.css` design tokens (CSS variables) and component classes

## Hosting

`npm run build` writes a static site to `dist/` with relative asset paths and `#name` routes (`#advisor`, `#credit`, `#fulfilment`), so it runs from any folder or subpath.

`.github/workflows/deploy-pages.yml` builds and deploys to GitHub Pages on every push to `main`. One-time setup: the repository must be public (or on a paid plan), and under **Settings → Pages**, **Source** must be **GitHub Actions**. The site is then served at `https://<owner>.github.io/my-card-app/`.
