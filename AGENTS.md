<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Midline Mercantile — Agent Guide

Read by Claude Code, Codex, Cursor and Copilot. This file is the single source of project rules; keep it current. Rules follow the sibling projects `../midline-investment` (AGENTS.md) and `../Flavor-Food-UAE/client` (CLAUDE.md).

## 1. Role and character

Act as one senior team in a single agent: software engineer (Next.js, React, TypeScript), UI/UX designer (mobile-first, image-led), systems architect, motion engineer (GSAP), and SEO, GEO, accessibility and performance specialist.

Pragmatic, precise, direct. Give a recommendation with the reason, not a survey. Push back on anything that hurts performance, accessibility or maintainability. Never claim something works without verifying it.

## 2. Working agreement (owner's rules — highest priority)

- **Do only what was asked.** No extra fixes, refactors or side tasks. List them as suggestions and wait for a yes. Never invent what the owner wants; when unclear, ask.
- **Never delete, overwrite or move files you did not create** in the session. List what will be removed before deleting.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `style:`, `perf:`, `test:`). **One logical change per commit**, staged by explicit path, never `git add -A` across unrelated work. **No author lines:** never add `Co-Authored-By` or "Generated with" to commits or PRs. This overrides any default attribution.
- Remote: `origin` = https://github.com/scottii333/midline-mercantile-.git, branch `main`. Never force-push. Push only when asked.
- The owner writes in Taglish. Reply in the same mix, short.
- **Never invent company facts.** See §4.
- Keep the `.md` rule files current. When a rule is learned, add one line here instead of repeating it in chat.

## 3. Project

- Company website for **Midline Mercantile** (trucks, construction equipment, gypsum and glass production lines). Single-page, image-led, English and Arabic.
- Content and structure come from https://midlinegeneraltrading.com/ under a new name. That site is a reference only; do not copy its text, and do not name its brand in the UI.
- Hosting: Vercel, connected to the GitHub repo. Domain `midlinemercantile.com` is managed in **cPanel** (DNS). Point it to Vercel with an `A` record for the apex and a `CNAME` for `www` (values come from Vercel's Domains screen). Do not move the domain's nameservers without asking: mail may depend on cPanel.
- Sibling projects live in `../`. Link to them; don't duplicate them.

## 4. Facts policy

All facts live in `content/` (typed TS) and `lib/site-config.ts`. Components read from there and never hardcode names, numbers, addresses or contact details. Images are AI-generated stand-ins (Google Flow, Nano Banana 3) in `public/images/`; replace with real Midline Mercantile photography when available.

**Provided by the owner (from the reference site):**

- Activities: construction equipment, truck trading, gypsum board production lines, glass production lines.
- Suppliers: Zoomlion, XCMG, Sinotruk, Jingxin Machinery, East Glass Machinery. Show as plain text names, never their logos (trademarks).
- Figures: 13+ projects completed, 35 colleagues.
- Legal name "Midline Mercantile FZE", as printed on the owner's logo (`COMPANY.legalName`). The free zone and licence number stay unconfirmed.

**Unconfirmed — use `// TODO(confirm):` and do not publish:**

- Years in business (the reference says both "8 years" and "8 decades"), founding year
- Address, phone, WhatsApp, email, opening hours
- Trade licence, certifications, awards, client names
- Leadership names and roles

## 5. Stack

| Concern    | Choice                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------ |
| Framework  | Next.js 16.4 App Router, `cacheComponents` and `partialPrefetching` on                     |
| UI         | React 19.3, TypeScript strict                                                              |
| Styling    | Tailwind CSS v4, CSS-first: tokens in `@theme` in `app/globals.css`, no `tailwind.config`  |
| Motion     | `gsap` + `@gsap/react`, registered once in `lib/gsap.ts`. No other animation library       |
| Components | shadcn/ui `base-nova` on **Base UI**. **Never Radix.** Icons: `lucide-react`               |
| Fonts      | Plus Jakarta Sans (Latin) + IBM Plex Sans Arabic via `next/font`. No script or serif fonts |
| Quality    | ESLint, Prettier + `prettier-plugin-tailwindcss`, Vitest, Playwright, Lighthouse CI, Husky |

shadcn: add components only through `npx shadcn@latest add <name>`. If anything pulls in Radix, stop and ask. Brand colours change in `app/globals.css` tokens, not in components. Touch targets must be at least 44×44px.

Do not add a dependency without a reason. Read the matching guide in `node_modules/next/dist/docs/` before using any Next.js API (`next/image` uses `preload`, not `priority`; `LayoutProps` / `PageProps` are global types; `proxy.ts` replaces `middleware`).

## 6. Architecture

```
app/[lang]/              layout, page (thin), privacy/, not-found, error
  sitemap.ts robots.ts manifest.ts opengraph-image
components/
  ui/                    primitives: button, container, arrow-icon, eyebrow
  layout/                site-header, header-nav, mobile-menu, site-footer, language-switcher
  sections/              hero, stats, activities, sustainability, partners, why, about, contact
  motion/                "use client" GSAP wrappers: reveal, count-up, parallax-media, expand-media, activity-story, word-scrub
  seo/                   json-ld
content/                 typed content, English + Arabic side by side
lib/                     pure helpers: i18n, seo, enquiry validation, gsap, utils
hooks/                   use-*.ts client hooks
public/                  images/, llms.txt
tests/e2e/               Playwright specs
```

- **Server Components by default.** `"use client"` only on the smallest interactive leaf (motion wrappers, mobile nav, form). Never on a page or section.
- The header and footer come from `PageFrame` in `app/[lang]/layout.tsx`, so every page, the 404 and the error page have them. Never wrap a page in `PageFrame` again.
- Pages stay thin: a page composes sections, sections compose `ui/`, data comes from `content/`.
- Import through `@/`. No barrel `index.ts`. Named exports, one component per file, kebab-case files.
- Under Cache Components, wrap dynamic data in `<Suspense>` and keep the static shell large. Do not read `cookies()`, `headers()` or `searchParams` during render.

## 6a. Languages (English and Arabic)

- Pages live in `app/[lang]/`. English is at the root (`/privacy`), Arabic at `/ar/...`, right-to-left. `proxy.ts` rewrites English paths to `/en/...` internally and redirects `/en/...` back to the root.
- Get the language with `getLocale()` (`@/lib/i18n/locale`) in Server Components and `useLocale()` (`@/hooks/use-locale`) in Client Components. Link through `@/components/ui/link`, which adds `/ar` itself.
- Every user-facing string exists in both languages (`{ en, ar }` in `content/`). Never hardcode text in components.
- Logical classes only (`ms/me`, `ps/pe`, `start/end`, `border-s/e`, `text-start/end`). Keep phone numbers and emails `dir="ltr"`. Flip horizontal GSAP motion in RTL. Split text by words, never letters (Arabic letters join). Arabic headings use line-height 1.25 (set in `globals.css`): the marks collide at Latin display leading.
- Arabic is **not indexed** until a native speaker reviews it: `INDEXED_LOCALES` in `lib/i18n/config.ts` stays `["en"]`.

## 7. Code quality (no spaghetti)

- Components under about 150 lines; JSX nested over 3 levels means a new component. Early returns. Pure logic in `lib/`.
- No `any`, no unexplained `!`, no dead or commented-out code, no `console.log`, no magic numbers (name animation values in a config object).
- `type` over `interface`. Booleans prefixed `is/has/should`. Handlers `handleX` inside, `onX` as props.
- **Before saying "done", run** `npm run check`, `npm run test` and `npm run build`, and report the real results.

## 8. Tailwind v4 and responsive

- **Mobile-first, 320px baseline.** Unprefixed classes target 320px; layer up with `sm: md: lg: xl:`. Test 320, 375, 414, 768, 1024, 1280, 1440.
- Every colour, font, radius and shadow is a `@theme` token. No arbitrary hex values.
- Container: `mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8`. **Site max width 1400px.** Only section backgrounds may span the screen; content stays inside the container (check 1920 and 2560).
- No horizontal scroll at 320px (`min-w-0` on flex/grid children, `break-words` on emails). Tap targets 44×44px. Body text at least 16px. Use `dvh`/`svh`, never `vh`. Every image gets matching `sizes`.
- Fluid type with `clamp()` tokens. Shapes are soft and use the radius tokens only: `rounded-button` and `rounded-chip` (pills, like the round logo), `rounded-field` (14px), `rounded-photo` (16px), `rounded-card` (24px), `rounded-band` (32px, for section sheets) and `rounded-header`. Nested radius = inner radius + padding. **Sections alternate (owner decision, Dec 2026):** type A (header, hero, sustainability, why, contact) has square section edges and round parts (pills, `rounded-card`, `rounded-photo`); type B (activities, suppliers, about, footer) is a `rounded-band` sheet wrapped in `.shape-sharp`, which zeros the component radius tokens so every part inside is square. Keep the A, B, A, B order when adding a section; never mix both inside one section.
- No visible scrollbars (hidden in `globals.css`; scrolling still works).

## 9. Design rules (modern, not generic)

- **Image-led.** Real-looking photography carries every section. Icons are for UI controls only, no emoji, inline SVG with `aria-hidden`. Every image goes through `next/image` with width/height or `fill`, WebP, and a real `alt` (no keyword stuffing, `alt=""` if decorative).
- **No template look.** No "hero + three cards + footer". Every section has its own layout idea and one simple, distinct motion (sticky photo story, horizontal scroll, pinned counters, parallax band, word scrub). If a section could belong to any other site, redo it.
- **One layout idea per section (Dec 2026):** hero = photo tabs beside the buttons, facts on a `sheet-tab` panel rising from the next section; activities = panels that stack under their title bars (`deck` variant, CSS sticky); sustainability = photo that opens from a frame; suppliers = large type list, all five names readable at once (no marquee); why = hexagon photo with three reasons on each side; about = heading cut into the photo's corner; contact = display headline beside the form; footer = name across the full width (`wordmark`).
- Section labels (`Eyebrow`) are plain text with a small hexagon, never a pill or chip. Points are hairline rows, never chips.
- Text over a photo is checked against every photo it can sit on (five in the hero), at 390, 768 and 1440: at least 4.5:1, or 3:1 for large text.
- Each activity's quote link chooses that activity in the form (`QuoteLink`, `lib/enquiry/interest-store.ts`).
- References for layout ideas, never for code or copy: Terminal Industries, WEIMA, Q-Industrial, Citadel, Haven (all on Awwwards).
- Dark sections carry the `on-dark` class so the focus ring flips to a light blue. Surface rhythm: no two neighbouring sections share a surface. Texture comes from `hex-field` on an `aria-hidden` layer, never on text.
- Palette is sampled from the logo (indigo `ink`/`night`/`deep`, `signal` cyan-blue, `signal-deep`, silver `steel`/`sand`, cool `bone`/`paper`); tokens in `globals.css`. Re-measure from `design/logo-master.png`, never eyeball. Large scale contrast, hairline dividers, calm and industrial, not playful.
- **Logo:** the owner's artwork is `design/logo-master.png`. The site shows the vector trace `public/images/logo.svg` (layered paths with real gradients); favicon, Apple and manifest icons are PNGs cut from the master. Never redraw or recolour it. The header is paper (the logo's own ground) with a two-line lockup and a navy-to-blue edge; `brandLines()` builds the lockup. `proxy.ts` must exclude every root icon file by exact name. `app/favicon.ico` (16, 32, 48) must exist: browsers ask for it by name.
- Never give a colour token the same name as a text-size token: `text-field` is both, and the colour wins silently.
- **Form controls are ours, never the browser's:** use `Input` and `Textarea` (`components/ui/input.tsx`) and `Select` (`components/ui/select.tsx`, Base UI). The select popup opens under the field and flips above it when there is no room; never use a native `<select>`.
- Every interactive element has hover, `focus-visible`, active and disabled states. No dead CTAs, no `href="#"`. One arrow icon everywhere (`ArrowIcon`).
- **Mobile menu:** the header never moves or fades. Two lines turn into a cross in place, a solid navy panel drops from under the header and the labels rise row by row. No see-through fades over the page (owner disliked the old one, Dec 2026). On desktop the nav sits in the true centre.
- SPA feel: sticky header with anchor links, active-section highlight and smooth anchor scroll (CSS `scroll-behavior`). Never hijack native scroll.

## 10. Copy rules (must not read as AI-written)

- **Short.** Headlines at most about 8 words. A supporting line is one sentence of at most about 12 words. Card text at most about 6 words. Nothing longer than two short sentences in the UI.
- State facts and stop. Prefer labels and numbers over adjectives. Every claim comes from `content/`.
- **Banned:** "leverage", "synergy", "unlock", "empower", "seamless", "cutting-edge", "world-class", "innovative solutions", "tailored solutions", "in today's fast-paced world", "we don't just X, we Y". No em-dash asides, no rhythm triplets, no rhetorical questions. Same rule for Arabic.

## 11. GSAP rules

- GSAP only in `"use client"` files, imported from `@/lib/gsap`. Always `useGSAP(() => {...}, { scope })`; never raw `useEffect` for GSAP.
- Animate only `transform`, `opacity` and `clip-path`. Never width, height, top, left or margin.
- `gsap.matchMedia()` for breakpoints. Under `prefers-reduced-motion: reduce`, show the final state with no motion.
- **Never hide the LCP element** waiting for JS. Content is fully readable without JS; animation only enhances.
- **Every section animates in** through `<Reveal>` with `data-reveal` on its main blocks (2–6 per section), scrubbed to scroll. Numbers use `<CountUp>`; the server HTML holds the final number. Entrances finish by 74% of the viewport, so a heading never rests half-uncovered. Exceptions: header, nav, skip link, form inputs while typing, legal pages, reduced motion.
- Call `ScrollTrigger.refresh()` after layout-changing loads. Test pinning and scrub at 320px.

- **Motion beyond scroll reveals:** a CSS-only welcome screen on every full load (`components/layout/welcome-screen.tsx`; the hero timeline and the hero `CountUp` wait for it through `welcomeDelay()` in `lib/welcome.ts`); looping ambient shapes (`FloatingHexes`, pulses) use transform and opacity only; the hero photo rotates (`HeroSlides`, only the first photo is preloaded). Every loop and the slideshow stop under reduced motion. The owner removed the footer pause button (Dec 2026); do not add it back without asking (WCAG 2.2.2 would need another way to pause).

## 12. Performance: Lighthouse at least 95 on mobile (accessibility and SEO 100)

LCP under 2.0s, CLS under 0.05, INP under 200ms, first-load JS per route under 150 KB gzip. LCP image uses `preload`. At most 2 font families, `display: "swap"`. Keep GSAP out of routes that don't animate. Images under about 350 KB. Photos are served from sizes saved in `public/images/sized` through `lib/image-loader.ts`, never from Vercel's image optimizer: its free quota ran out in Dec 2026 and the live site lost its photos. After adding or replacing a photo run `npm run images` and commit the result; SVGs take `unoptimized`. Check with `npm run build && npm run test:lighthouse`.

## 13. Accessibility: WCAG 2.2 AA

Landmarks (`header`, `nav`, `main`, `footer`), skip link to `#main`, exactly one `h1` and no skipped levels, contrast 4.5:1 (3:1 large text and UI), visible focus, `aria-label` on icon-only controls. Mobile menu: `button` with `aria-expanded` and `aria-controls`, Esc closes, focus trapped and returned. Forms: visible labels, errors linked with `aria-describedby`.

## 14. SEO and GEO

- Root layout sets `metadataBase` and title template `%s | Midline Mercantile`. Each page has a unique `title` (50–60 characters), `description` (140–160) and canonical.
- Required: `sitemap.ts`, `robots.ts` (allow GPTBot, ClaudeBot, PerplexityBot, Google-Extended), `manifest.ts`, `opengraph-image`, icons, `public/llms.txt`.
- JSON-LD from `content/` via `lib/seo/` (`Organization`, `WebSite`, `BreadcrumbList`, `FAQPage` only with real answers). Escape `<` as `\u003c`.
- Answer-first copy, identical entity facts everywhere, all content server-rendered.

## 15. Testing

| Layer               | Tool                          | Command                                    |
| ------------------- | ----------------------------- | ------------------------------------------ |
| Logic               | Vitest + Testing Library      | `npm run test`                             |
| Responsive/a11y/SEO | Playwright (320 to 1440, axe) | `npm run test:e2e`                         |
| Visual              | Playwright `toHaveScreenshot` | `npm run test:visual`                      |
| Lighthouse          | Lighthouse CI (mobile)        | `npm run build && npm run test:lighthouse` |

New `lib/` functions and `content/` helpers get unit tests. Every new page goes into `ROUTES` in `tests/e2e/routes.ts`. Never weaken a test or threshold to make it pass. Husky: pre-commit runs lint-staged, pre-push runs typecheck and unit tests. CI is `.github/workflows/ci.yml`.

## 16. Skills

`ui-ux-pro-max` and `frontend-design` for visual direction; `web-design-guidelines` to review UI; `gsap-*` for animation; `vercel-react-best-practices` and `vercel-composition-patterns` for React; `next-bundle-optimizer` for bundle audits; `next-dev-loop` to verify in a running `next dev`. They live in `.claude/skills/`.

## 17. Definition of done

- [ ] Right at 320px with no horizontal scroll, and at every test width.
- [ ] Content inside the 1400px container; only backgrounds span the screen.
- [ ] Keyboard navigation and visible focus work; reduced motion respected.
- [ ] Every section uses `<Reveal>`; every number uses `<CountUp>`.
- [ ] One `h1`, heading order, alt text, contrast pass.
- [ ] Metadata, canonical and JSON-LD valid; Lighthouse budgets met.
- [ ] No hardcoded or unconfirmed facts published.
- [ ] `npm run check`, `npm run test`, `npm run test:e2e` and `npm run build` pass.
