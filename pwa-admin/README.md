# pwa-admin

Admin panel for the PWA Constructor. React 19 + TypeScript + Vite + TanStack Router.

## Getting started

Requires Node 22 (recommended: 22.22.2). Run `nvm use` — version is pinned in `.nvmrc`. Use **yarn only** — npm is blocked via `preinstall` hook.

```bash
yarn install
yarn dev
```

## Tech stack

| Layer         | Library           |
| ------------- | ----------------- |
| Framework     | React 19          |
| Language      | TypeScript 6      |
| Bundler       | Vite 8            |
| Routing       | TanStack Router   |
| State         | Zustand v5        |
| Styles        | Tailwind CSS v4   |
| UI components | shadcn/ui (Radix) |
| Charts        | Recharts 3        |

---

## Architecture rules

These are **mandatory** conventions. New code must follow them — see the integrations refactor as an example of what to avoid.

### 1. Package manager — yarn only

Never use `npm install` or `npm ci`. The repo has no `package-lock.json` by design (`.npmrc`: `package-lock=false`).

```bash
yarn install          # install
yarn dev              # local dev
yarn build            # production build
yarn lint             # ESLint
```

CI uses `corepack enable && yarn install --frozen-lockfile`.

---

### 2. API layer — `src/api/*.ts`

Every backend endpoint lives in a **typed function** in `src/api/`. No component or hook ever calls `apiRequest` directly.

```
src/api/
  pwas.ts          ← getPwas(), createPwa(), deletePwa(), ...
  campaigns.ts     ← getCampaigns(), createCampaign(), ...
  domains.ts       ← getDomains(), bindDomain(), ...
  uploads.ts       ← uploadFile()
  ...
```

URL constants live in `src/lib/api/config.ts` under the `API` object.

**Pattern:**

```ts
// src/api/integrations.ts
export async function getCloudflareCF(): Promise<Integration[]> {
  return apiRequest<Integration[]>(API.integrationsCF);
}

export async function createCloudflareCF(
  input: CreateCFInput,
): Promise<Integration> {
  return apiRequest<Integration>(API.integrationsCF, {
    method: "POST",
    body: input,
  });
}
```

**Never do this in a component or hook:**

```ts
// ❌ wrong — raw apiRequest in a hook/component
const data = await apiRequest("/admin/integrations/cloudflare", { ... });
```

---

### 3. Store layer — `src/store/*.ts`

State lives in **Zustand stores**. Lists use `createListStore` from `src/lib/create-list-store.ts` — it provides `items`, `total`, `page`, `perPage`, `loading`, `error`, `fetch`, `setFilters`, `setPage`, `setPerPage` out of the box.

**Pattern (list):**

```ts
// src/store/use-pwas-store.ts
export const usePwasStore = createListStore<Pwa, PwaFilters>({
  fetchFn: async ({ page, per_page, signal, ...filters }) => {
    const res = await getPwas({ page, per_page, ...filters }, signal);
    return { items: res.pwas, total: res.total };
  },
  initialFilters: { status: "all", q: "" },
});
```

**Rules:**

- `loading` and `error` always live in the store, never as local `useState`
- `fetch` is called from `useEffect` in a hook, not from a page component
- The store calls the typed API function — never `apiRequest` directly

---

### 4. Hooks — `src/hooks/*.ts`

Hooks contain **business logic**: calling store actions, error handling, mutations, derived state.

```ts
// src/hooks/use-pwas.ts
export function usePwas() {
  const fetch = usePwasStore((s) => s.fetch);
  const items = usePwasStore((s) => s.items);
  const loading = usePwasStore((s) => s.loading);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { items, loading };
}
```

**Rules:**

- Never call `apiRequest` directly from a hook — use the `src/api/` function
- Form field state (`name`, `email`) can be local `useState` in a form hook
- `loading`/`error` for mutations must come from or be written to the store
- No business logic in TSX components — it goes in a hook

---

### 5. Components — `src/components/`

Components are **UI only**. They receive props and render. They do not fetch data or manage loading state.

**shadcn first:** before building a custom component, check `src/components/ui/`. If the component exists there, use it.

---

### 6. Colors and variants

Never hardcode colors at the call site. Bake new colors into a component variant.

```tsx
// ❌ wrong
<Badge className="bg-green-500 text-white">Active</Badge>

// ✅ correct — variant defined once in the component
<Badge variant="active">Active</Badge>
```

---

### 7. TypeScript

- `any` is forbidden — ESLint will error
- `// eslint-disable` requires a comment explaining why
- All API response types must be declared (use generics on `apiRequest<T>`)
- Input types for API calls must be explicit (`CreatePwaInput`, not an inline object type)

---

### 8. React patterns

**No setState in effects.** Derive state with `useMemo` instead:

```ts
// ❌ wrong
useEffect(() => {
  setDerived(compute(a, b));
}, [a, b]);

// ✅ correct
const derived = useMemo(() => compute(a, b), [a, b]);
```

**No singletons for ref-like state.** Use `useRef`.

**Async in effects:** call the async function without `await` inside the effect body, return a cleanup if needed.

---

## Project structure

```
src/
  api/           ← typed API functions per domain
  components/
    ui/          ← shadcn/ui components (check here first)
    layout/      ← AppPage, Sidebar, etc.
    pwa/         ← PWA-specific components
    push/        ← Push-specific components
  hooks/         ← business logic hooks
  lib/
    api/
      client.ts  ← apiRequest (used only in src/api/)
      config.ts  ← API URL constants (API object)
      types.ts   ← ApiException, ListEnvelope
    create-list-store.ts  ← factory for paginated Zustand stores
  routes/        ← TanStack Router pages (_app.*.tsx)
  store/         ← Zustand stores
```
