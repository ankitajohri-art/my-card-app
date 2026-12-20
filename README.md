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
