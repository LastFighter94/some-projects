// In production the admin SPA and its API are same-origin: Caddy serves
// admin-dist and reverse-proxies /api/auth/* and /api/admin/* to the
// admin service on the same $ADMIN_DOMAIN (see pwa-back/Caddyfile). So
// when VITE_API_URL is unset (the production build doesn't set it),
// target the current origin instead of a hardcoded host — otherwise the
// bundle baked `http://localhost:8081` and the browser hit its own
// machine (ERR_CONNECTION_REFUSED). Local dev sets VITE_API_URL via .env
// (see .env.example). `||` so an empty value also falls through.
export const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined) ||
  (typeof window !== "undefined"
    ? window.location.origin
    : "http://localhost:8081");

export const MOCK_MODE =
  (import.meta.env.VITE_API_MOCK as string | undefined) === "true";

export const API = {
  // Auth
  login: "/api/auth/login",
  refresh: "/api/auth/refresh",
  logout: "/api/auth/logout",
  forgotPassword: "/api/auth/forgot-password",
  resetPassword: "/api/auth/reset-password",
  me: "/api/auth/me",
  changePassword: "/api/auth/password",

  // Campaigns
  campaigns: "/api/admin/campaigns",
  campaign: (id: number) => `/api/admin/campaigns/${id}`,
  campaignMetrics: (id: number) => `/api/admin/campaigns/${id}/metrics`,
  campaignCancel: (id: number) => `/api/admin/campaigns/${id}/cancel`,
  campaignAudiencePreview: "/api/admin/campaign-audience/preview",

  // PWA
  pwas: "/api/admin/pwas",
  pwa: (id: number) => `/api/admin/pwas/${id}`,
  pwaStatus: (id: number) => `/api/admin/pwas/${id}/status`,
  pwaDuplicate: (id: number) => `/api/admin/pwas/${id}/duplicate`,
  pwaApplyTemplate: (id: number) => `/api/admin/pwas/${id}/apply-template`,
  pwaValidate: (id: number) => `/api/admin/pwas/${id}/validate`,
  pwaRestore: (id: number) => `/api/admin/pwas/${id}/restore`,
  pwaWhitePage: (id: number) => `/api/admin/pwas/${id}/white-page`,
  pwaTranslations: (id: number) => `/api/admin/pwas/${id}/translations`,
  pwaTranslation: (id: number, locale: string) =>
    `/api/admin/pwas/${id}/translations/${locale}`,

  // Domains
  domains: "/api/admin/domains",
  domain: (id: number) => `/api/admin/domains/${id}`,
  domainOwn: "/api/admin/domains/own",
  domainSubdomain: "/api/admin/domains/subdomain",
  domainSearch: "/api/admin/domains/search",
  domainBuy: "/api/admin/domains/buy",
  domainRecheck: (id: number) => `/api/admin/domains/${id}/recheck`,
  domainDisable: (id: number) => `/api/admin/domains/${id}/disable`,
  domainFree: "/api/admin/domain-free",

  // Pixels
  pixels: "/api/admin/pixels",
  pixel: (id: number) => `/api/admin/pixels/${id}`,

  // Integrations
  integrations: "/api/admin/integrations",

  // Tags
  tags: "/api/admin/tags",
  tag: (id: number) => `/api/admin/tags/${id}`,

  // Media templates
  mediaTemplates: "/api/admin/media-templates",
  mediaTemplate: (id: number) => `/api/admin/media-templates/${id}`,

  // Template strings
  templateStrings: "/api/admin/template-strings",

  // Reference
  locales: "/api/admin/locales",
  countries: "/api/admin/countries",
  reference: "/api/admin/reference",
  timezones: "/api/admin/timezones",

  // Uploads
  uploads: "/api/admin/uploads",

  // Stats
  statsTimeseries: "/api/admin/stats/timeseries",
  statsTotals: "/api/admin/stats/totals",
  statsDashboard: "/api/admin/stats/dashboard",
  statsActivityByPwa: "/api/admin/stats/activity-by-pwa",
  statsBreakdown: "/api/admin/stats/breakdown",

  // AI
  pwaAiGenerate: (id: number) => `/api/admin/pwas/${id}/ai/generate`,
  pwaAiTranslate: (id: number) => `/api/admin/pwas/${id}/ai/translate`,
  pwaAiReviews: (id: number) => `/api/admin/pwas/${id}/ai/reviews`,
  pwaAiAvatar: (id: number) => `/api/admin/pwas/${id}/ai/avatar`,

  // Stats
  dashboardStats: "/api/admin/stats/dashboard",
  dashboardTimeseries: "/api/admin/stats/timeseries",
  dashboardPwaActivity: "/api/admin/stats/activity-by-pwa",
} as const;
