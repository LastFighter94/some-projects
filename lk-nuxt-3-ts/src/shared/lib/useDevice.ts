export const useDevice = () => {
  const headers = useRequestHeaders(['user-agent']);
  const ua = headers['user-agent'] || '';

  const isMobile = /mobile|android|iphone|ipad/i.test(ua);

  return {
    isMobile,
  };
};
