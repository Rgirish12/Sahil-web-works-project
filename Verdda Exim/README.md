# Verdda Exim

Phase 1 setup (Astro, TypeScript, Tailwind CSS v4) — awaiting brand assets and Phase 3 plan approval before design and content implementation.

## Structure

```text
Verdda Exim/
├── astro.config.mjs       # Astro + Tailwind CSS v4 (@tailwindcss/vite)
├── tsconfig.json          # Strict TypeScript config
├── package.json
├── public/
│   └── media/             # Future static media/downloads
└── src/
    ├── assets/
    │   ├── logo/          # Original company logo (Phase 2)
    │   ├── products/      # Product photos (Phase 2)
    │   └── videos/        # Product/company videos (Phase 2)
    ├── components/        # Reusable UI components (Phase 4)
    ├── data/              # Structured site data (products, catalogues, testimonials, markets, certifications)
    ├── i18n/              # English & Marathi copy dictionaries
    ├── layouts/           # Shared page layouts
    ├── pages/
    │   ├── index.astro    # Bare Phase 1 setup shell
    │   └── mr/            # Marathi routes (Phase 4)
    └── styles/
        └── global.css     # Tailwind CSS v4 entry
```

## Scripts

```sh
npm run dev      # Local development server
npm run check    # Astro + TypeScript diagnostics
npm run build    # Production build to ./dist/
npm run preview  # Preview production build
```
