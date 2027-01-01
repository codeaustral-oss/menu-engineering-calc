# Menu Engineering Matrix & Delivery Profit Calculator

[![CI](https://github.com/codeaustral-oss/menu-engineering-calc/actions/workflows/ci.yml/badge.svg)](https://github.com/codeaustral-oss/menu-engineering-calc/actions/workflows/ci.yml)

> **Live Web App (Free, Zero Login):** https://codeaustral-oss.github.io/menu-engineering-calc/

A zero-dependency, 100% browser-based implementation of the **Kasavana & Smith Menu Engineering Matrix** plus a **Delivery App Commission Profit Simulator** (DoorDash, Uber Eats, Grubhub, Rappi, iFood).

## What It Calculates

- **Quadrant Classification:** Automatically scores every dish against weighted average contribution margin and the 70% popularity mix rule (**Stars**, **Plowhorses**, **Puzzles**, **Dogs**)
- **Blended Food Cost % & Gross Profit:** Live rollup as you edit prices, ingredient costs, or monthly unit sales
- **Delivery Commission Simulator:** Shows true net margin per delivery order after commission % + packaging cost, and computes the **exact delivery menu price** needed to preserve your dine-in dollar margin
- **Instant CSV Export & Printable Report:** Export the full matrix to spreadsheets with one click

## Related Open Data & Tools

- [restaurant-margin-benchmarks](https://github.com/codeaustral-oss/restaurant-margin-benchmarks) — CC BY 4.0 SEC 10-K, NRA, delivery parity, kitchen yield & 12-metro restaurant margin dataset
- [restaurant-margin-math](https://github.com/codeaustral-oss/restaurant-margin-math) — Zero-dependency MIT ESM + Python library for AP→EP batch yield, delivery parity, pour cost & variance
- [restaurant-menu-benchmarks](https://github.com/codeaustral-oss/restaurant-menu-benchmarks) — MIT menu engineering & print spec dataset
- [delivery-app-photo-specs](https://github.com/codeaustral-oss/delivery-app-photo-specs) — Verified 2026 DoorDash/Uber Eats/Rappi/iFood image specs
- [RestaurantMargin](https://restaurantmargin.com/tools) — Free restaurant food cost, batch yield, bar pour & delivery commission calculators
- [MenuCrafters](https://menucrafters.com/) — Restaurant menu design & print-ready PDF studio
- [FoodPhoto AI](https://foodphoto.ai/) — Turn smartphone dish photos into high-converting menu & delivery shots

## Run Tests

```bash
npm test
```

## License

MIT — © 2026 [CodeAustral LLC](https://codeaustral.com/)
