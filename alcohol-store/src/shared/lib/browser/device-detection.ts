export function isBrowser() {
  return typeof window !== 'undefined';
}

export function isPseudoMobile() {
  return isBrowser() && window.innerWidth <= 768;
}

export function isPseudoMobileOrTablet() {
  return isBrowser() && window.innerWidth <= 1024;
}

export function isOpenedByAnotherWindow() {
  return Boolean(window.opener && !window.opener.closed);
}
