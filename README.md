# hanamdavid.github.io

Personal portfolio of Juan David Guarnizo: a bilingual (EN default, ES at `/es/`) editorial site built with Astro and Tailwind CSS v4. It ships no framework JavaScript.

## Commands

| Command           | Action                                     |
| :---------------- | :----------------------------------------- |
| `npm install`     | Install dependencies                       |
| `npm run dev`     | Dev server at `localhost:4321`             |
| `npm run build`   | Build to `./dist/`                         |
| `npm run preview` | Preview the production build               |
| `npm run check`   | Type-check `.astro` files and content      |

Pushing to `main` builds and deploys to the `gh-pages` branch (`.github/workflows/gh-pages.yml`).

## Where things live

- **Design tokens**: `src/styles/global.css`. The raw palette lives in `@theme`, semantic tokens (`--bg`, `--fg`, `--accent`…) are defined per `[data-theme]`, and custom utilities (`eyebrow`, `glass`, `link-quiet`…) are there too. Tailwind v4 is CSS-first, so there is no `tailwind.config.mjs`.
- **Syntax theme**: `src/styles/shiki-theme.mjs`. Colors are CSS variables, so code follows the light/dark toggle.
- **UI strings**: `src/i18n/ui.ts` (both locales), with helpers in `src/i18n/utils.ts`.
- **Case studies**: `src/content/works/{en,es}/<slug>.md`. The schema is in `src/content.config.ts`. Use the same filename in both locales so pages link to each other through hreflang.
- **Atelier essays**: `src/content/atelier/{en,es}/*.md`
- **Journal (blog)**: `src/content/blog/{en,es}/<slug>.md`, with frontmatter `title, description, date, tags, draft`. Use the same filename in both locales. RSS is served at `/rss.xml` and `/es/rss.xml`.
- **Aristotle quotes**: `src/data/aristotle.ts`. Only attested lines, cited by Bekker number.
- **Chapters / navigation**: `src/data/chapters.ts` drives the header, the home index and the prev/next links. Localized URL segments are in `routes` in `src/i18n/utils.ts`.
- **Portrait**: `src/assets/portrait/`. Three aligned transparent layers (navy, teal echo, mono echo) were cut from `Personal.svg` and are used by the Folio spread (`src/components/portrait/PortraitFolio.astro`).
- **Photographs**: `src/assets/deco/`. Crops extracted from `Catedral.svg` (Las Lajas: hero arch + Architecture plate), `Golden_Hour.svg` (Correspondence plate) and `guitar_improv.svg` (video frame only, recomposed as a collage). Astro emits AVIF/WebP. The root `.svg` sources are git-ignored.
- **Folio components**: `src/components/folio/`. `FolioFigure` is an arch/plate frame with curtain unveil and drawn outline, `Plate` is a full-bleed photograph, `GuitarCollage` and `ArchOutline` round them out. CTAs are in `src/components/ui/Button.astro` (`velvet` | `ghost`).
- **Parallax**: CSS scroll-driven animations (`.parallax` + `--px-*` variables in `global.css`). There is no JavaScript, and it is static where unsupported or under reduced motion.
- **Experience, profile links, architecture snippets**: `src/data/`
