# Car painting website

Vite + Vue 3 + TypeScript + SCSS + vue-router, custom SSR prerender (no Nuxt, no Tailwind). Hosting: Cloudflare Pages.
Plan, open tasks and decisions: `docs/ROADMAP.md` (local, not in git). The pre-launch brief is archived in `docs/archive/`.
Talk to the user in Russian. Site copy is written in Russian first, then translated to ka and en.

## Commands

- `npm run dev` — dev server (port 4300)
- `npm run build` — typecheck → client → SSR → `scripts/prerender.mjs` (HTML, sitemap, robots into `dist/`)
- `npm run preview` — serve the built site
- `npm run lint` — oxlint, `npm run format` — oxfmt
- `npm run indexnow` — after a deploy: send sitemap URLs (or `-- /path …`) to IndexNow (Bing, Yandex); key file `public/<key>.txt`

## Structure

```
src/
  app.ts, entry-client.ts, entry-server.ts   app factory, hydration, SSR
  App.vue                                    shell: promo bar, header, RouterView, footer
  router.ts                                  routes = pages × visible locales
  config/          site.ts (brand, domain, phone, geo, Google Business links, sameAs profiles, PROMO — site-wide
                   discount: null = no promo), pages.ts (pages and per-locale slugs; a page without a slug for a
                   locale doesn't exist there — the blog is ru only: `hasPage`, `pageIdsFor`)
  types/           all interfaces and types, by topic (content.ts = shape every locale's content must match)
  constants/       locale-independent constants: image paths, srcset sizes, og images, icons, header height
  utils/           pure functions without Vue: imageSources, ogImageUrl, formatPrice, padNumber, messengers, schema,
                   textLinks (in-text links), promo (discounted price, end date)
  i18n/            locales.ts (3 locales: ru, ka, en; published flag), messages/<lang>.ts — short UI strings
  data/            locale-independent data: prices, servicePages (heroWork, case), blocks, works (pages, home),
                   cases (step-by-step car stories), faq, stages, services, paintCodes, beforeAfter (slider pairs),
                   reviews (Google reviews shown on the site; add new ones monthly), articles (blog: slug, dates,
                   photo, related services)
  content/<lang>/  content texts by topic; keys typed by ids from data/. Loaded with the locale, read via useContent()
                   (content/index.ts — untranslated locales fall back to ru)
  content/ru/articles/  blog (ru only, not part of Content): index.ts — BLOG_UI + ARTICLE_TEASERS (cards),
                   <id>.ts — article text, bodies.ts — map for ArticlePage. Plan and rules: docs/blog.md
  pages/           pages (…Page.vue)
  components/      shared components (BaseIcon — inline SVG icons from constants/icons.ts)
    layout/        PromoBar, SiteHeader, SiteFooter, SiteLogo, LangSwitcher, ContactDock (mobile), FloatingContact (desktop)
    sections/      full page sections with their own heading (…Section.vue)
    blocks/        reusable pieces placed inside sections or pages (PriceTable, PhotoLightbox, EstimateForm, MapEmbed…)
  composables/     useXxx (usePromo — promo state: on by config, switched off in the browser after the end date)
  seo/             useSeo (title, description, og:image per page), hreflang
  styles/          _tokens.scss, _mixins.scss, _ui.scss, base.scss
functions/api/estimate.ts   Cloudflare Pages Function: "estimate by photo" form → Telegram group.
                            Spam is dropped silently (`{ ok: true }` + console.log, nothing to Telegram):
                            honeypot `website` filled, `page` not starting with `/`, > 3 requests per IP / 10 min
public/images/     works/ (webp 400/800/1200), og/ (link previews, jpg 1200×630), hero/, brand/
```

## Order inside `<script setup>`

1. Imports
2. `defineProps` / `defineEmits`
3. Composables: `useRoute()`, `useI18n()`, `useSeo()`
4. Constants
5. State: `ref`, `reactive`
6. `computed`
7. Functions
8. `watch`
9. Lifecycle hooks: `onMounted`, `onBeforeUnmount`

Import groups in this order: `vue` → libraries → `@/…` → sibling files (`./`). Types go on separate `import type` lines.

SFC blocks: `<script setup lang="ts">` → `<template>` → `<style scoped lang="scss">`.

Do not declare interfaces, types, constants or pure functions in `.vue` files — they live in `types/`, `constants/`, `utils/`. A component keeps only its own state and logic. Imported functions can be called directly in the template.

## Rules

**Naming and files**

- Components in PascalCase; sections `…Section.vue`, pages `…Page.vue`.
- Data constants in UPPER_CASE (`PRICES`), everything else in camelCase.
- `id`s in `src/data/` are English camelCase (`hood`, `frontBumper`) and are never renamed: translations reference them.
- One section — one component. Over ~250 lines — split it.

**SSR and hydration**

- `window`, `document`, `localStorage` — only in `onMounted` or event handlers.
- Anything browser-dependent (scroll, viewport size, date, `Math.random`) may change markup only after mount, otherwise it diverges from the prerendered HTML.

**Links and SEO**

- Internal links — only `RouterLink` + `pagePath(id, locale)`, never a hand-written `href="/…"`: slugs differ per locale.
- Exactly one `h1` per page, headings in order h1 → h2 → h3.
- Every page calls `useSeo` with a title and description.

**Texts**

- No hardcoded text in templates: short strings go to `i18n/messages`, content to `content/<lang>/`.
- Content texts are typed by ids from `data/` (`satisfies Record<Id, string>`) so no locale can miss an item.
- Links to other pages inside block texts (`content/<lang>/blocks.ts`): `[link text](pageId#blockId)` → RouterLink. Only where the text already talks about that service, at most one per block and ~2–3 per page, descriptive link text.
- Prices come only from `data/prices.ts` (tables, lists, FAQ placeholders like `{bumper}`); a promo discount is applied on top via `usePromo`, never by editing the numbers.
- Never write: guarantees or turnaround times, "best"/"No. 1", texts copied from autosyndicate / autosyndycate. Staff: «маляры и рихтовщики с опытом от 12 лет» (painters and body repairers, 12+ years).
- Brand promise (use in copy): «Красим под ключ: выправим, сварим, загрунтуем и покрасим — всё в одном месте». Body-repair line: «Рихтовка и кузовной ремонт: вытягиваем, варим, правим геометрию — и сразу красим у себя. Машину не нужно возить по разным сервисам».
- Positioning: «покраска полного цикла». Home page, titles and H1 stay about painting. Body repair (кузовной ремонт, рихтовка, сварка, стапель, антикор) is a full service with its own page (`/kuzovnoy-remont`) and prices, but always framed as the first stage of painting, done on site («выправим, сварим — и сразу красим у себя»). Never promise body repair without painting; no PDR. No separate pages for single body operations (welding, frame) until Search Console shows demand.

**Styles**

- BEM: `.block`, `.block__el`, `.block--mod`; states via `.is-open`.
- Colors, fonts and repeated sizes — only tokens from `_tokens.scss`. One light theme ("Kraft"), no dark theme.
- Media queries — mixins `above()` / `below()`; animations — inside `@include motion`.
- No `!important`.

**Images and icons**

- Image `src`/`srcset` come from `imageSources()` (`utils/image.ts`): `srcset` 400/800/1200, `sizes` from `constants/images.ts`, `width`/`height`, `loading="lazy"` (except hero), `alt` is required.
- `/images/*` is cached for 30 days (`public/_headers`: browsers and Cloudflare's CDN). Never overwrite a published image under the same name — visitors would keep seeing the old one for up to a month. A changed image (new photo, new crop) gets a version suffix in its base name: `wheels-gloss` → `wheels-gloss-v2` (files `wheels-gloss-v2-{400,800,1200}.webp`), then update `image` in `src/data/` and delete the old files. Images not yet deployed may be overwritten freely.
- Icons — inline SVG with `currentColor`.

**Accessibility**

- An action is a `<button>`, navigation is an `<a>`/`RouterLink`. Icon-only buttons require `aria-label`.

**TypeScript and state**

- No `any`. Data uses `as const` and `satisfies`. Props — `defineProps<{ … }>()`.
- Emits — an array of strings, no TS signatures; event names in kebab-case, the variable is always `emit`:
  ```ts
  const emit = defineEmits(['close', 'select-color', 'update-value'])
  ```
- State: props down, events up, shared state via composables. No Pinia.

**Comments and formatting**

- Comments only where the "why" is not obvious. No `// ----------` dividers.
- Formatting — oxfmt only (`.oxfmtrc.json`: no semicolons, single quotes, width 100).
