# LendLoop

Neighborhood tool-lending board. Next.js frontend, Convex backend, Clerk auth, n8n automations.
Goals: server-side RBAC, HMAC-signed webhooks, idempotent automations.

## Stack

- **Next.js 16** (App Router, React 19, TypeScript strict, Tailwind CSS 4) — `src/`
- **Convex** (database + backend functions, runs in Convex's cloud) — `convex/`
- **Clerk** (`@clerk/nextjs` 7) — authentication; package installed only, not wired into the app yet
- **n8n** (Docker) — automations; planned: `n8n/workflows/*.json` + `docker-compose.yml`

One repo, one `package.json`. Not a monorepo on purpose: the frontend imports Convex's
generated types from `convex/_generated/` directly. Only split into `apps/` + `packages/`
if a second app needs the same backend.

## Layout

```
src/app/[locale]/   ALL routes live here (root layout included); /en/..., /ar/...
src/components/     shared UI used across features
  ui/               building blocks: button, drawer (behavior from Radix)
  layout/           the app frame: site-header, app-layout, navbar, nav-menu, mobile-nav,
                    page-header, locale-switcher, theme-toggle
src/features/       one folder per feature (tools/, requests/, loans/…), created with the
                    feature: its components (server ones load data, client ones handle
                    clicks), plus feature-only helpers and types
src/providers/      React context providers (Convex, theme, locale…); composed in app/layout.tsx
src/theme/          design tokens and theme config (colors, typography, radius, light/dark mode)
src/localization/   next-intl setup: routing.ts (locales, RTL), request.ts, navigation.ts,
                    <locale>.json (en.json, ar.json) — no hard-coded UI text
src/proxy.ts        middleware (Next 16 name for middleware.ts): next-intl language routing
convex/             schema.ts, http.ts, seed.ts, lib/, one folder per table (users/, roles/…)
                    with constants.ts, validators.ts, schema.ts, queries.ts, mutations.ts
convex/_generated/  created by `npx convex dev` — commit it, never edit it
```

## Commands

```
npm run dev                 # Next.js dev server (localhost:3000)
npx convex dev              # sync convex/ to the dev deployment, regenerate types
npm run lint                # ESLint
npm run format              # Prettier: format every file (format:check to only check)
npx tsc --noEmit            # type-check the app
npx tsc -p convex/tsconfig.json   # type-check Convex functions
npm run build               # production build — run before calling work done
```

## Rules

### Git
- **Never commit or push.** The user commits. Suggest a descriptive commit message instead
  (conventional prefix: `feat:`, `fix:`, `chore:` …, with a body explaining what and why).
  Use the `stage-change` skill to stage one specific change (only its files/lines) and prefill VS Code's
  Source Control box.
- Branches: `type/short-description` (e.g. `chore/project-setup`, `feature/tool-listing`),
  created from `develop`. Flow: work branch → `develop` → `test` → `main`.
- Remote uses the SSH host alias `github-personal` (key `~/.ssh/personalgithub`).

### Where code goes
- `app/` route files stay thin: they read params and render one component from
  `features/` or `components/`; no UI or data logic of their own.
- No container/presentational split: a server component loads its own data (Convex
  `fetchQuery`/`preloadQuery`) and passes plain props to small client components next to it.
  Live data (`useQuery`) lives in the client component that shows it.
- Code used by one feature stays in `features/<name>/`; it moves to `components/` (or
  `lib/`) only once a second feature needs it. Features don't import from each other.
- No barrel files (`index.ts` re-exporting a folder): import from the file itself.
- Providers never go in `components/`.
- Server vs client: folders are by purpose, never by where code runs, and names carry no
  `Client`/`Server` suffix. A client component starts with `"use client";` and, on the next
  line, `// Client: <why>` (state, current URL, clicks, browser APIs, context). No such
  line = server component. Keep client components small, at the edges (passed into slots).
  Code that must never reach the browser (secrets, authed server calls): `import "server-only"`.
- Pages are grouped: `(public)/` (navbar only: home, auth) and `(app)/` (navbar + sidebar).
- Each group has `not-found.tsx` and `error.tsx` (one-line re-exports of
  `components/layout/not-found-message` / `error-message`), so the frame stays on those
  pages; `(app)/loading.tsx` shows while an app page loads. Unknown URLs hit
  `(public)/[...rest]/page.tsx`, which calls `notFound()`.
- UI building blocks: tricky behavior (focus trap, keyboard, popups) comes from **Radix**
  (`radix-ui`); the markup and classes are ours. Write one component with plain props
  (`<Drawer open title …>`), not a component per tag. No component kit (shadcn, MUI…):
  build on Radix directly, like `ui/drawer.tsx`.
  Combine classes with `cn` from `@/theme/cn` (knows our font-size tokens). Icons:
  `lucide-react`. Links styled as buttons: `<Button asChild><Link href=…>…</Link></Button>`.
  UI text is always a prop or translation, never hard-coded English (e.g. sr-only "Close").
  Watch any copied code for `Math.random()`/`Date.now()` in render (breaks prerendering) and
  setState-in-effect (lint error).
- File names: lowercase with dashes (`page-header.tsx`, `mobile-nav.tsx`).
  Component names inside stay PascalCase (`export function PageHeader`).
- UI text comes from `localization/`, colors and fonts from `theme/`, not inline values.

### Theme
- Tailwind 4: no `tailwind.config.js`. Tokens live in `src/theme/` as `@theme` blocks, split by
  type: `typography.css` (sizes, weights, fonts), `colors.css` (palette, light/dark colors, mode
  rules). `index.css` imports them and is imported by `src/app/globals.css`. Adding a token
  creates its utility class; a new token type (spacing, radius…) gets its own file in `index.css`.
- Use the semantic tokens: `text-display|title|heading|subheading|body|label|caption`,
  `font-regular|medium|semibold|bold`, colors `background, surface, surface-muted, border,
  foreground, foreground-muted, primary, primary-hover, primary-foreground, primary-subtle,
  overlay, success, warning, danger`, raw palette `brand-50…900`. Avoid hard-coded hex and
  `black/…`/`white/…`.
- Semantic colors use `light-dark()`, so they switch with the mode on their own — don't add
  `dark:` overrides for them. Mode follows the OS until the user picks one with the navbar
  toggle; the pick is saved in `localStorage` and applied before paint by `themeScript`
  (`src/theme/mode.ts`) as `data-theme="light|dark"` on `<html>`. Neutrals are plain greys
  (zinc); teal is for accents only.

### Localization (next-intl, English + Arabic)
- Language is in the URL (`localePrefix: "always"`); `src/proxy.ts` runs next-intl's routing.
  Don't switch to cookie-based locale: it breaks prerendering
  under `cacheComponents`.
- Get the locale with `next/root-params` (`locale()`) or next-intl, never by awaiting a
  page's catch-all `params` outside `<Suspense>` — that fails `next build`.
- Server Components: `await getTranslations("Namespace")`. Client Components:
  `useTranslations("Namespace")` (provided by `LocalizationProvider`).
- Every new key goes in **both** `en.json` and `ar.json`; `en.json` drives the types.
- Use `Link`/`redirect`/`useRouter` from `@/localization/navigation`, not `next/link` /
  `next/navigation`, so URLs keep their language.
- Arabic is RTL (`<html dir="rtl">`): use logical Tailwind classes (`ms-*`, `me-*`, `ps-*`,
  `pe-*`, `start-*`, `end-*`, `text-start`) instead of `ml-*`/`mr-*`/`left-*`/`text-left`.
- Direction is set once: `<html dir>` in the root layout, and `LocalizationProvider` tells
  Radix.
  Components never check the locale for it: use logical classes and `side="start" | "end"`
  (Drawer), which flip on their own.

### Next.js
- `cacheComponents: true` is on. Anything that reads request data (cookies, headers, auth
  session, uncached fetches) must render inside `<Suspense>`, or `next build` fails.
- Middleware file is `src/proxy.ts` (not `middleware.ts`).
- Import from `src/` with the `@/` alias.

### Security
- Auth (Clerk) isn't wired in yet — don't add sign-in, middleware or providers for it
  unless asked.
- Enforce permissions on the server (Convex functions / server code), never only in the UI.
- Never expose secret keys to client code.
- Don't read or print `.env*` files. They're gitignored and hold keys.

### Convex
Full guidelines: `.claude/rules/convex.md` (folder layout, validators, queries, auth, Next.js usage).
- One folder per table; each table is defined in `<table>/schema.ts` and combined in `convex/schema.ts`.
- Every function has `args` **and** `returns` validators; no `.filter()` — use indexes.
- Public functions check permissions on the server (`PermissionKey`, not roles); backend-only
  ones are `internal*`.
- Webhooks from n8n/Clerk arrive as Convex `httpAction`s: verify the HMAC signature first,
  and make handlers idempotent (safe to receive the same event twice).

## Next.js version notes

`AGENTS.md` is maintained by `next dev` (it re-adds its block if removed). Its rules apply here:

@AGENTS.md

## Project skills

Project-specific skills live in `.claude/skills/<name>/SKILL.md`; topic rules in `.claude/rules/*.md`.
