# Project Architecture & Feature Guide

This document defines the folder structure, layer boundaries, and conventions for adding or updating features in this Next.js (App Router) codebase.

---

## Folder Structure

```text
src/
├── app/                        # ROUTING ONLY (page.tsx, layout.tsx, route.ts)
│                               # Keep thin: validate/fetch via server/services, compose feature views.
├── components/
│   ├── ui/                     # Generic UI primitives (CrowdUpLoader, ToggleSwitch)
│   └── common/                 # Shared across features (DashboardShell, DashboardSidebar, ThemeToggle)
├── features/                   # Feature modules (max 3 folder levels inside a feature)
│   ├── admin/
│   ├── analytics/
│   ├── auth/
│   ├── dashboard/
│   ├── editor/                 # components/, hooks/, data/, types.ts
│   ├── landing/
│   ├── leads/
│   ├── onboarding/
│   ├── public-profile/
│   └── settings/
│       └── <feature>/
│           ├── components/     # Feature UI components
│           ├── hooks/          # Feature-specific hooks (optional)
│           ├── data/           # Feature-specific static data/helpers (optional)
│           ├── actions.ts      # Server actions for this feature (optional)
│           ├── constants.ts    # Feature-specific config/constants (optional)
│           └── types.ts        # Feature-specific types (optional)
├── server/                     # Backend only — NEVER import into "use client" components
│   ├── db/                     # Supabase server & admin clients (server.ts, admin.ts)
│   ├── services/               # Business logic + DB/external API calls (no JSX/React)
│   └── validators/             # Zod schemas & request validation
├── constants/
│   ├── assets.ts               # ALL asset paths (images, icons, logos, metadata)
│   ├── config.ts               # Non-secret app config (limits, defaults, nav, site domain)
│   ├── routes.ts               # ALL app & API route paths
│   └── strings.ts              # ALL user-facing copy, grouped by feature/page
├── hooks/                      # Hooks shared across multiple features
├── lib/                        # Client-safe generic helpers (http, format, themeStore, supabaseClient)
├── styles/                     # Shared stylesheets
└── types/                      # Global shared TypeScript types
```

---

## Layer Rules (Separation of Concerns)

- **Dependency direction**:
  - `app/` → `features/` + `server/services/`
  - `features/` → `components/ui/`, `components/common/`, `constants/`, `hooks/`, `lib/`, `types/`, and `server/` (only via Server Components, `actions.ts`, or API routes)
  - `server/services/` → `server/db/` + `server/validators/`
- **Never import `src/server/*` inside `"use client"` components.** Use `src/lib/supabaseClient.ts` for browser Supabase access, or call a server action / API route.
- **UI components**: Render UI and manage local UI state only. No direct DB queries or backend business logic.
- **`server/services/`**: Own all business logic, Supabase queries, and external API calls. No JSX, no React imports.
- **`app/**/route.ts` & `actions.ts`**: Thin glue only — parse/validate input with `server/validators/`, call `server/services/`, and return the response.
- **Next.js `cacheComponents` note**: With `cacheComponents: true` in `next.config.ts`, any Server Component calling `connection()` or `cookies()` inside `app/**/page.tsx` or `layout.tsx` must be wrapped in `<Suspense>`.

---

## Component Size Rules (Avoid Over-Splitting)

- **Do not create tiny single-use files.** Only extract a component into its own file if **at least one** is true:
  1. It is reused in **2 or more** places.
  2. It has meaningful independent state/logic and exceeds **~150 lines**.
  3. It is a clearly independent UI block (e.g., `ProfileCard`, `LinkEditor`).
- Keep a page's main UI in **one feature view component** (e.g., `AboutView.tsx`, `ContactView.tsx`) rather than scattering it across many small files.
- Keep small single-use helper components as **local functions below the main component** in the same file.
- Aim for **2–3 files max** to understand any screen.
- Keep nesting shallow: **maximum 3 folder levels** inside `src/features/<feature>/`.

---

## Constants & Assets Rules

- **`src/constants/assets.ts`**: Register every image, icon, logo, and manifest path in `ASSETS`. Never hardcode `/images/...`, `/brand/...`, or `/icons/...` paths in components.
- **`src/constants/routes.ts`**: Register every page and API route in `ROUTES`. Use `ROUTES.*` instead of inline route strings.
- **`src/constants/strings.ts`**: Keep user-facing copy (headings, labels, placeholders, error/toast messages) grouped by feature/page in `STRINGS`.
- **`src/constants/config.ts`**: Store non-secret app config, limits, storage keys, and navigation definitions. Keep all secrets in `.env` / `.env.local`.

---

## Naming & Style Conventions

- **Component files**: `PascalCase.tsx` (e.g., `DashboardHome.tsx`, `LoginForm.tsx`).
- **Non-component files**: `camelCase.ts` (e.g., `profileService.ts`, `useCopyToClipboard.ts`).
- **Imports**: Always use the `@/` path alias (avoid `../../../` relative chains).
- **Client boundaries**: Keep Server Components as the default; add `"use client"` only where state, effects, browser APIs, or event handlers are required.
- **No barrel (`index.ts`) files** unless a folder is imported from 3+ places.

---

## Checklist for Adding a New Feature

1. Create `src/features/<feature>/components/` (plus `hooks/`, `actions.ts`, `types.ts` only if needed).
2. Add any new routes to `src/constants/routes.ts`, copy to `src/constants/strings.ts`, and assets to `src/constants/assets.ts`.
3. Put validation schemas in `src/server/validators/<feature>.ts` and DB/business logic in `src/server/services/<feature>Service.ts`.
4. Add thin route/page entrypoints under `src/app/` (with `<Suspense>` if dynamic data is read).
5. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` before committing.
