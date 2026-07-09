export type PushStatus = "planned" | "sent" | "draft";
export type PushType = "one-time" | "interval";

export type PushRow = {
  id: number;
  code: string;
  domain: string;
  status: PushStatus;
  pwa: string;
  launchedAt: string;
  country: string;
  sent: number;
  opened: number;
  cr: string;
  type: PushType;
};
