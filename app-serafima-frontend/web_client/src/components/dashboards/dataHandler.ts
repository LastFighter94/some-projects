export const TOKEN = '1234abcd456jfoij9348fjeuhfh3409tu39eofehgh53498ewfj';

export const domain = 'https://superset-iframe.dl.irkutskoil.ru';

export function regenerateNext(url: string) {
  const param = url.replace(domain, '');
  const encodedParam = encodeURIComponent(param);
  return `next=${encodedParam}`;
}

export function regenerateUrl(url: string) {
  const newUrl = `${domain}/login/?token=${TOKEN}`;
  const next = regenerateNext(url);

  return `${newUrl}&${next}`;
}
