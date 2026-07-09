import { serverLog } from '@/shared/lib/server-log';

interface Event {
  containerId: string;
  adsP1: string;
  puid1?: string | boolean;
}

export function sendYandexAdEvent({ adsP1, containerId, puid1 }: Event) {
  const {
    public: { adsOwnerId, adsP2 },
  } = useRuntimeConfig();

  // @ts-ignore
  if (window.yaContextCb) {
    // @ts-ignore
    window.yaContextCb.push(() => {
      console.log(puid1);
      // @ts-ignore
      window.Ya.adfoxCode.create({
        ownerId: adsOwnerId,
        containerId,
        params: {
          p1: adsP1,
          p2: adsP2,
          puid1,
        },
      });
    });
  } else {
    serverLog('yaContextCb not initialized', true);
  }
}
