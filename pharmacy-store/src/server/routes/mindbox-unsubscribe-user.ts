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

  try {
    await event.$fetch(
      `https://api.mindbox.ru/v3/operations/sync?endpointId=${endpointId}&operation=User.UnsubscribeAllChannels`,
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
  } catch (error: any) {
    console.log('error.message', error?.message);
    errorMessage = error?.message || 'Error send mindbox event';
  }

  if (errorMessage) {
    return {
      status: false,
      errorMessage,
    };
  }

  return {
    status: true,
  };
});
