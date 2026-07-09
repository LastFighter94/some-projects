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

export function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    window.navigator.userAgent,
  );
}
