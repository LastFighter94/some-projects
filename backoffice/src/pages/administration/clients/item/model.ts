export interface ExternalSession {
  minutes: number
  seconds: number
  accessToken: string
  adminToken: string
}

export const defaultStoreUrl = 'https://new.366.ru';

export const storeUrlMap: ReadonlyMap<string, string> = new Map([
  ['gz.ru', 'https://new.gorzdrav.org'],
  // ['gz.ru', 'http://localhost:3000'],
  // ['gz.ru', 'https://flex-stage-web-gz.366.ru/'],
  ['366.ru', defaultStoreUrl],
]);

export interface IframeMessage {
  isIframe: boolean;
  type: string;
  redirectUrl?: string;
}
