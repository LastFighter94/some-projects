import { openSearchLogger } from '../../shared/lib/openSearchServerOnly';
import { OPENSEARCH_ORDERS_INDEX } from '../../shared/config/opensearch-indexes';

export default defineEventHandler(async (event) => {
  let body = await readBody(event);
  const config = useRuntimeConfig(event);
  const { theme } = config.public;

  if (typeof body !== 'object') {
    body = {};
  }

  const logger = openSearchLogger();

  if (logger) {
    const message = body.message || 'order-created';

    logger.info(message, {
      message,
      index: OPENSEARCH_ORDERS_INDEX,
      theme,
      ...(body || {}),
    });
  }

  return {
    status: logger ? 'sent' : 'dont sent',
    bodyType: typeof body,
    hello: 'world',
  };
});
