# Project

Frontend: **Vite + React + TypeScript**  
UI: **shadcn/ui + Tailwind**  
Tables: **AG Grid (Community)**  
State: **Zustand + TanStack Query**

---

## Requirements

- **Node.js >= 22**
- **Yarn**

---

## Getting started

Install dependencies:

```bash
yarn
```

## Shadcn/ui

### Add components to ui kit from shadcn

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add card
//or
npx shadcn@latest add button input card
```

## Architecture (FSD)

```
src/
├─ app/
│  ├─ providers/               # app-level providers (router/query/theme)
│  ├─ router/                  # routing config
│  ├─ styles/                  # global styles (tailwind + tokens)
│  └─ index.tsx                # app bootstrap
│
├─ pages/                      # route-level pages
│  └─ <page>/
│     ├─ ui/
│     └─ index.ts
│
├─ widgets/                    # large UI blocks (e.g. navbar, tables)
│  └─ <widget>/
│     ├─ ui/
│     ├─ model/
│     └─ index.ts
│
├─ features/                   # user actions / use-cases (filters, edit, export)
│  └─ <feature>/
│     ├─ ui/
│     ├─ model/                # zustand stores, feature logic
│     └─ index.ts
│
├─ entities/                   # domain entities (user, order, ...)
│  └─ <entity>/
│     ├─ model/                # types, api, mappers, selectors
│     ├─ ui/                   # small entity-specific UI
│     └─ index.ts
│
├─ shared/
│  ├─ api/                     # http client (axios/fetch wrapper), shared api types
│  ├─ config/                  # env, constants
│  ├─ lib/                     # helpers (cn, formatters, etc.)
│  └─ ui/
│     ├─ kit/                  # shadcn/ui components
│     └─ data-grid/            # AG Grid wrapper + common config
│
├─ assets/                     # static assets
└─ main.tsx                    # Vite entrypoint
```
