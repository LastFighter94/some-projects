import {
  type CampaignItemModel,
  createCampaignItemModel,
} from "@/api/campaigns/models/campaign-item.model.ts";
import { apiRequest } from "@/lib/api/client";
import { API, MOCK_MODE } from "@/lib/api/config";
import { abortableDelay } from "@/lib/abortable-delay";
import type { ListEnvelope } from "@/lib/api/types";

// ─── Types ───────────────────────────────────────────────────────────────────

export type CampaignType = "oneshot" | "interval";
export type CampaignStatus =
  | "draft"
  | "scheduled"
  | "running"
  | "done"
  | "canceled";
export type CampaignIconMode = "pwa" | "custom";

export type Campaign = {
  id: number;
  team_id: number;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  title: string;
  body: string;
  click_url: string | null;
  icon_mode: CampaignIconMode;
  icon_url: string | null;
  countries: string[] | null;
  tags: string[] | null;
  run_at: string | null;
  timezone: string | null;
  interval_seconds: number | null;
  next_run_at: string | null;
  sent_count: number;
  opened_count: number;
  failed_count: number;
  gone_count: number;
  created_at: string;
  updated_at: string;
  pwa_ids: number[] | null;
  pwa_names?: { id: number; name: string }[] | null;
};

export type CampaignListParams = {
  status?: CampaignStatus;
  type?: CampaignType;
  page?: number;
  per_page?: number;
  q?: string;
  tag?: string;
  country?: string;
  date_from?: number;
  date_to?: number;
  sort?:
    | "name"
    | "created_at"
    | "status"
    | "type"
    | "sent_count"
    | "next_run_at";
  order?: "asc" | "desc";
};

export type CampaignCounts = {
  total: number;
  active: number;
  scheduled: number;
  done: number;
};

export type CampaignListResponse = ListEnvelope<"campaigns", Campaign> & {
  counts?: CampaignCounts;
};

export type CreateCampaignInput = {
  name: string;
  type: CampaignType;
  title: string;
  body: string;
  pwa_ids: number[];
  click_url?: string;
  icon_mode?: CampaignIconMode;
  icon_url?: string;
  banner_url?: string;
  countries?: string[];
  tags?: string[]; // фильтр по тегу подписчика
  pwa_tags?: string[]; // PWA с этими тегами добавляются в аудиторию
  domain_ids?: number[]; // PWA, привязанные к этим доменам
  platforms?: string[]; // ios | android | desktop | other
  run_at?: number;
  timezone?: string;
  interval_seconds?: number;
};

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: 1,
    team_id: 1,
    name: "Промо весна",
    type: "oneshot",
    status: "scheduled",
    title: "Получи бонус!",
    body: "100% на первый депозит",
    click_url: "https://casinoroval.ru/promo",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["CZ"],
    tags: ["promo"],
    run_at: "2026-06-18T12:00:00Z",
    timezone: "Europe/Prague",
    interval_seconds: null,
    next_run_at: null,
    sent_count: 0,
    opened_count: 0,
    failed_count: 0,
    gone_count: 0,
    pwa_ids: [1],
    created_at: "2026-04-18T10:00:00Z",
    updated_at: "2026-04-18T10:00:00Z",
  },
  {
    id: 2,
    team_id: 1,
    name: "Еженедельный кешбэк",
    type: "interval",
    status: "running",
    title: "Ваш кешбэк готов",
    body: "Забирайте 10% от потерь каждую неделю",
    click_url: "https://hotcasino.com/cashback",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["UK"],
    tags: ["cashback"],
    run_at: "2026-05-15T09:00:00Z",
    timezone: "Europe/London",
    interval_seconds: 604800,
    next_run_at: "2026-06-22T09:00:00Z",
    sent_count: 34,
    opened_count: 12,
    failed_count: 2,
    gone_count: 1,
    pwa_ids: [2],
    created_at: "2026-05-01T08:00:00Z",
    updated_at: "2026-05-15T09:05:00Z",
  },
  {
    id: 3,
    team_id: 1,
    name: "Черновик рассылки",
    type: "oneshot",
    status: "draft",
    title: "Новые слоты",
    body: "10 новых игр уже ждут вас",
    click_url: "",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["UA"],
    tags: [],
    run_at: null,
    timezone: null,
    interval_seconds: null,
    next_run_at: null,
    sent_count: 0,
    opened_count: 0,
    failed_count: 0,
    gone_count: 0,
    pwa_ids: [1],
    created_at: "2026-04-18T14:00:00Z",
    updated_at: "2026-04-18T14:00:00Z",
  },
  {
    id: 4,
    team_id: 1,
    name: "Матч-день",
    type: "oneshot",
    status: "done",
    title: "Ставки на финал!",
    body: "Коэффициент 5.0 на победителя",
    click_url: "https://betking.com/football",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["DE"],
    tags: ["sport"],
    run_at: "2026-05-02T18:00:00Z",
    timezone: "Europe/Berlin",
    interval_seconds: null,
    next_run_at: null,
    sent_count: 150,
    opened_count: 63,
    failed_count: 3,
    gone_count: 5,
    pwa_ids: [3],
    created_at: "2026-04-28T10:00:00Z",
    updated_at: "2026-05-02T18:30:00Z",
  },
  {
    id: 5,
    team_id: 1,
    name: "Турнир июнь",
    type: "oneshot",
    status: "scheduled",
    title: "Турнир с призовым фондом $10 000",
    body: "Регистрация открыта",
    click_url: "https://spinpalace.net/tournament",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["PL"],
    tags: ["tournament"],
    run_at: "2026-06-01T10:00:00Z",
    timezone: "Europe/Warsaw",
    interval_seconds: null,
    next_run_at: null,
    sent_count: 0,
    opened_count: 0,
    failed_count: 0,
    gone_count: 0,
    pwa_ids: [4],
    created_at: "2026-05-20T12:00:00Z",
    updated_at: "2026-05-20T12:00:00Z",
  },
  {
    id: 6,
    team_id: 1,
    name: "VIP рассылка март",
    type: "oneshot",
    status: "done",
    title: "Эксклюзивное предложение для VIP",
    body: "Персональный бонус $500",
    click_url: "https://jackpotcity.ru/vip",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["RU"],
    tags: ["vip"],
    run_at: "2026-03-10T12:00:00Z",
    timezone: "Europe/Moscow",
    interval_seconds: null,
    next_run_at: null,
    sent_count: 220,
    opened_count: 92,
    failed_count: 4,
    gone_count: 8,
    pwa_ids: [5],
    created_at: "2026-03-05T10:00:00Z",
    updated_at: "2026-03-10T12:45:00Z",
  },
  {
    id: 7,
    team_id: 1,
    name: "Реактивация июнь",
    type: "oneshot",
    status: "scheduled",
    title: "Мы скучаем по вам!",
    body: "Бонус на возвращение — 50 фриспинов",
    click_url: "https://luckybet.com/welcome-back",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["UK"],
    tags: ["reactivation"],
    run_at: "2026-06-20T11:00:00Z",
    timezone: "Europe/London",
    interval_seconds: null,
    next_run_at: null,
    sent_count: 0,
    opened_count: 0,
    failed_count: 0,
    gone_count: 0,
    pwa_ids: [2],
    created_at: "2026-06-01T09:00:00Z",
    updated_at: "2026-06-01T09:00:00Z",
  },
  {
    id: 8,
    team_id: 1,
    name: "Апрель — выигрыши",
    type: "oneshot",
    status: "done",
    title: "Топ выигрышей апреля",
    body: "Смотрите кто выиграл в этом месяце",
    click_url: "https://royalvegas.com/winners",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["FR"],
    tags: [],
    run_at: "2026-04-05T14:00:00Z",
    timezone: "Europe/Paris",
    interval_seconds: null,
    next_run_at: null,
    sent_count: 88,
    opened_count: 37,
    failed_count: 1,
    gone_count: 3,
    pwa_ids: [6],
    created_at: "2026-04-01T10:00:00Z",
    updated_at: "2026-04-05T14:30:00Z",
  },
  {
    id: 9,
    team_id: 1,
    name: "Интервал — акции",
    type: "interval",
    status: "running",
    title: "Новые акции каждую неделю",
    body: "Не пропустите выгодные предложения",
    click_url: "https://casinoroval.ru/deals",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["CZ"],
    tags: ["promo"],
    run_at: "2026-02-25T10:00:00Z",
    timezone: "Europe/Prague",
    interval_seconds: 604800,
    next_run_at: "2026-06-08T10:00:00Z",
    sent_count: 310,
    opened_count: 128,
    failed_count: 5,
    gone_count: 12,
    pwa_ids: [1],
    created_at: "2026-02-20T08:00:00Z",
    updated_at: "2026-06-01T10:05:00Z",
  },
  {
    id: 10,
    team_id: 1,
    name: "Бонус за первый депозит",
    type: "oneshot",
    status: "done",
    title: "100% бонус на депозит",
    body: "Удвой первый депозит прямо сейчас",
    click_url: "https://betway.com/deposit",
    icon_mode: "pwa",
    icon_url: "",
    countries: ["NL"],
    tags: ["deposit"],
    run_at: "2026-03-12T10:00:00Z",
    timezone: "Europe/Amsterdam",
    interval_seconds: null,
    next_run_at: null,
    sent_count: 77,
    opened_count: 32,
    failed_count: 2,
    gone_count: 4,
    pwa_ids: [7],
    created_at: "2026-03-08T10:00:00Z",
    updated_at: "2026-03-12T10:30:00Z",
  },
];

/**
 * Счётчики для карточек статистики на странице рассылок.
 *
 * @param items — полный список кампаний до пагинации (`slice` ещё не применён).
 *   В `mockPaginate` сюда передаётся исходный массив `items`, а не `sliced`.
 * @param type — если задан, `total` и остальные счётчики считаются только по этому типу;
 *   остальные фильтры (статус, поиск и т.д.) на counts не влияют.
 */
function computeCampaignCounts(
  items: Campaign[],
  type?: CampaignType,
): CampaignCounts {
  const base = type ? items.filter((c) => c.type === type) : items;
  return {
    total: base.length,
    active: base.filter((c) => c.status === "running").length,
    scheduled: base.filter((c) => c.status === "scheduled").length,
    done: base.filter((c) => c.status === "done").length,
  };
}

function mockPaginate(
  items: Campaign[],
  params?: CampaignListParams,
): CampaignListResponse {
  let result = [...items];

  if (params?.type) result = result.filter((c) => c.type === params.type);
  if (params?.status) result = result.filter((c) => c.status === params.status);
  if (params?.q) {
    const q = params.q.toLowerCase();
    result = result.filter((c) => c.name.toLowerCase().includes(q));
  }
  if (params?.tag) result = result.filter((c) => c.tags?.includes(params.tag!));
  if (params?.country)
    result = result.filter((c) => c.countries?.includes(params.country!));
  if (params?.date_from)
    result = result.filter(
      (c) => new Date(c.created_at).getTime() / 1000 >= params.date_from!,
    );
  if (params?.date_to)
    result = result.filter(
      (c) => new Date(c.created_at).getTime() / 1000 <= params.date_to!,
    );

  if (params?.sort) {
    const dir = params.order === "asc" ? 1 : -1;
    result.sort((a, b) => {
      const key = params.sort!;
      const av =
        key === "next_run_at"
          ? (a.next_run_at ?? a.run_at ?? "")
          : (a as Record<string, unknown>)[key];
      const bv =
        key === "next_run_at"
          ? (b.next_run_at ?? b.run_at ?? "")
          : (b as Record<string, unknown>)[key];
      if (av == null) return 1;
      if (bv == null) return -1;
      return av < bv ? -dir : av > bv ? dir : 0;
    });
  }

  const page = params?.page ?? 1;
  const perPage = params?.per_page ?? 20;
  const total = result.length;
  const sliced = result.slice((page - 1) * perPage, page * perPage);

  return {
    campaigns: sliced,
    total,
    page,
    per_page: perPage,
    counts: computeCampaignCounts(items, params?.type), // items — полный список, не страница
  };
}

// ─── API functions ────────────────────────────────────────────────────────────

export async function getCampaigns(
  params?: CampaignListParams,
  signal?: AbortSignal,
): Promise<CampaignListResponse> {
  if (MOCK_MODE) {
    await abortableDelay(120, signal);
    return mockPaginate(MOCK_CAMPAIGNS, params);
  }
  return apiRequest<CampaignListResponse>(API.campaigns, {
    params: params as Record<
      string,
      string | number | boolean | null | undefined
    >,
    signal,
  });
}

/** Получить модели Campaigns */
export async function getCampaignsModels(
  params?: CampaignListParams,
  signal?: AbortSignal,
): Promise<CampaignItemModel[]> {
  const data = await getCampaigns(params, signal);

  return data.campaigns.map((item) => createCampaignItemModel(item));
}

export async function getCampaign(
  id: number,
): Promise<{ campaign: Campaign; pwa_ids: number[] }> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 80));
    const campaign = MOCK_CAMPAIGNS.find((c) => c.id === id);
    if (!campaign) throw new Error("Campaign not found");
    return { campaign, pwa_ids: campaign.pwa_ids ?? [] };
  }
  return apiRequest(API.campaign(id), {});
}

export async function createCampaign(
  input: CreateCampaignInput,
): Promise<Campaign> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 200));
    const campaign: Campaign = {
      id: Math.max(...MOCK_CAMPAIGNS.map((c) => c.id)) + 1,
      team_id: 1,
      status: input.run_at ? "scheduled" : "draft",
      click_url: "",
      icon_url: "",
      countries: [],
      tags: [],
      interval_seconds: null,
      next_run_at: null,
      sent_count: 0,
      opened_count: 0,
      failed_count: 0,
      gone_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...input,
      run_at: input.run_at ? new Date(input.run_at * 1000).toISOString() : null,
      timezone: input.timezone ?? null,
      icon_mode: input.icon_mode ?? "pwa",
    };
    MOCK_CAMPAIGNS.push(campaign);
    return campaign;
  }
  return apiRequest<Campaign>(API.campaigns, {
    method: "POST",

    body: input,
  });
}

export async function cancelCampaign(id: number): Promise<void> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 100));
    const c = MOCK_CAMPAIGNS.find((c) => c.id === id);
    if (c) c.status = "canceled";
    return;
  }
  await apiRequest(API.campaignCancel(id), {
    method: "POST",
  });
}
