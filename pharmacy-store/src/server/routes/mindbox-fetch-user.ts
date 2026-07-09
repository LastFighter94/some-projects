export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const config = useRuntimeConfig(event);
  const { isDefaultTheme, mindboxEndpointId } = config.public;
  const { mindboxSecretKey } = config;
  let endpointId = mindboxEndpointId;

  if (!endpointId) {
    endpointId = isDefaultTheme ? '366.ru' : 'gorzdrav.ru';
  }

  let errorMessage;
  let result;
  let userInfo = null;

  if (body && body.customer) {
    try {
      result = await event.$fetch(
        `https://api.mindbox.ru/v3/operations/sync?endpointId=${endpointId}&operation=GetUserInfo.Mobilephone`,
        {
          method: 'POST',
          headers: {
            // 'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Mindbox secretKey="${mindboxSecretKey}"`,
          },
          body: JSON.stringify(body || {}),
        },
      );

      // @ts-ignore
      if (result && result.customer) {
        // @ts-ignore
        userInfo = result.customer.mobilePhone;
      }
    } catch (error: any) {
      console.log('error.message', error?.message);
      errorMessage = error?.message || 'Error send mindbox event';
    }
  }

  if (errorMessage) {
    return {
      status: false,
      errorMessage,
    };
  }

  return {
    status: Boolean(userInfo),
    userInfo,
  };
});
