import redisDriver, { RedisOptions } from 'unstorage/drivers/redis';
import { createStorage } from 'unstorage';

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const { isDefaultTheme, mindboxEndpointId } = config.public;

  let isApiOk = false;
  let isRedisOk = false;

  const services = [];

  // попытаемся сходить в апи
  try {
    const data = await event.$fetch(
      `${config.apiInternalUrl}/api/v1/dictionary-data/cities`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          Accept: 'application/json',
          'Flex-Locale': `country=RU;bs=${isDefaultTheme ? '366' : 'gz'}.ru`,
          'Flex-Region': 'region=MOS',
        },
      },
    );

    if (data && (data as Array<any>).length > 0) {
      isApiOk = true;
    }
  } catch (error: any) {
    console.log('error.message', error?.message);
  }

  // сходим в редис
  if (config.redisHost && config.redisPort) {
    const redisOptions: RedisOptions = {
      base: 'route:',
      host: config.redisHost,
      port: Number(config.redisPort),
    };

    const redisValue = parseInt(String(Math.random() * 13430), 10).toString();
    const redisKey = `liveness-ping-${redisValue}`;

    try {
      const storage = createStorage({
        driver: redisDriver({
          ...redisOptions,
        }),
      });

      await storage.setItem(redisKey, redisValue);

      const redisRes = await storage.getItem(redisKey);

      if (String(redisRes) === String(redisValue)) {
        isRedisOk = true;
      }
    } catch (error: any) {
      console.log('error.message', error?.message);
    }
  }

  services.push({
    name: 'api',
    status: isApiOk ? 'UP' : 'DOWN',
  });

  services.push({
    name: 'redis',
    status: isRedisOk ? 'UP' : 'DOWN',
  });

  return {
    status: isApiOk && isRedisOk ? 'UP' : 'DOWN', // 'DOWN'
    services,
  };
});
