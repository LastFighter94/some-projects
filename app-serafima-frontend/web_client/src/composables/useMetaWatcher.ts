type MetaWatcherOptions = {
  metaUrl?: string;
  interval?: number;
  onUpdate?: (newVersion: string) => void;
  onError?: (error: string) => void;
};

let currentVersion: string | null = null;
// eslint-disable-next-line no-undef
let intervalId: NodeJS.Timeout | null = null;

export function useMetaWatcher(options: MetaWatcherOptions = {}) {
  const {
    metaUrl = '/meta.json',
    interval = 60000,
    onUpdate = () => {
      window.location.reload();
    },
    onError = (error) => console.warn('Ошибка в meta watcher:', error),
  } = options;

  async function fetchMeta(): Promise<string | null> {
    try {
      const response = await fetch(metaUrl, { cache: 'no-cache' });
      if (!response.ok) {
        return null;
      }
      const data = await response.json();
      return data.version;
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Неизвестная ошибка');
      return null;
    }
  }

  async function checkVersion() {
    if (!intervalId) {
      return;
    }

    const newVersion = await fetchMeta();

    if (!newVersion) return;

    if (!currentVersion) {
      currentVersion = newVersion;
    }

    if (currentVersion && currentVersion !== newVersion) {
      onUpdate(newVersion);
    }
  }

  function start() {
    if (!intervalId) {
      intervalId = setInterval(checkVersion, interval);
      checkVersion();
    }
  }

  function stop() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  return { start, stop, checkVersion };
}
