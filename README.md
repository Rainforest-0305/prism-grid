# Prism Grid (프리즘 그리드)

Block puzzle game: place pieces, clear lines, keep the cascade going. The game is wrapped as an Apps-in-Toss mini-app (Granite) with a plain web build alongside.

- Play (web build): https://rainforest-0305.github.io/prism-grid/
- This branch holds the **source**. The `main` branch holds the built web output served by GitHub Pages.

## Run

```bash
npm install
npm run web:dev    # plain web dev server (Vite)
npm run typecheck
npm run web:build  # web build into dist/
```

## Notes

- **Ads:** the Apps-in-Toss build contains ads (`src/adPlacements.ts`, `src/toss/`).
- Production ad placement IDs and promotion codes are replaced with placeholders (`ait.v2.live.XXXXXXXXXXXXXXXX`, `__PROMOTION_CODE__`), so this source does not reproduce the production build as-is.
- Build output (`dist/`), submission bundles (`*.ait`), and internal work logs are not tracked.
