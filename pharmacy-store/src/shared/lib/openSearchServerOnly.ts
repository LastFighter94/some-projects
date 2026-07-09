import winston from 'winston';
import { Client } from '@opensearch-project/opensearch';
import { serverLog } from '@/shared/lib/server-log.ts';

export interface OSLog {
  index: string;
  message: string;
}

type OpenSearchTransportType = {
  info<T extends OSLog>(message: string, data: T): void;
};

let globalLogger: OpenSearchTransportType | null = null;
let openSearch = process.env.OPENSEARCH_CONFIG;

// логируем что то в opensearch
function initLogger() {
  if (globalLogger) {
    return;
  }

  try {
    if (openSearch) {
      openSearch = JSON.parse(openSearch);
    }
  } catch (e) {
    // eslint-disable-next-line
    console.log(e);
    openSearch = '';
  }

  if (!openSearch) {
    return;
  }

  // eslint-disable-next-line
  console.log('openSearchConfig', openSearch, typeof openSearch);
  // eslint-disable-next-line
  console.log('process.env.OPENSEARCH_CONFIG', process.env.OPENSEARCH_CONFIG);

  // @ts-ignore
  const osClient = new Client({
    ...(typeof openSearch === 'object' ? openSearch : {}),
    ssl: {
      rejectUnauthorized: false, // Set to true in production with valid SSL certificates
    },
  });

  // @ts-ignore
  class OpenSearchTransport extends winston.Transport {
    // @ts-ignore
    constructor(options) {
      super(options);
      // @ts-ignore
      this.client = options.client;
      // @ts-ignore
      // this.index = options.index;
    }

    // @ts-ignore
    log(info, callback) {
      const formatDate = () => {
        const d = new Date();
        let month = `${d.getMonth() + 1}`;
        let day = `${d.getDate()}`;
        const year = d.getFullYear();

        if (month.length < 2) month = `0${month}`;
        if (day.length < 2) day = `0${day}`;

        return [year, month, day].join('.');
      };

      const { level, message, index, ...meta } = info;

      const logIndex = `${index}-${formatDate()}`;

      const document = {
        index: logIndex,
        level,
        message,
        '@timestamp': new Date().toISOString(),
        timestamp: new Date().toISOString(),
        ...meta,
      };

      serverLog(document);

      // @ts-ignore
      this.client
        .index({
          // @ts-ignore
          index: logIndex,
          body: document,
        })
        .then(() => {
          // eslint-disable-next-line
          console.log('ok sent');
          // @ts-ignore
          this.emit('logged', info);
          callback();
        })
        // @ts-ignore
        .catch((err) => {
          // eslint-disable-next-line
          console.log('error sent');
          // @ts-ignore
          this.emit('error', err);
          callback(err);
        });
    }
  }

  const osTransport = new OpenSearchTransport({
    client: osClient,
    // index: osIndex,
  });

  const logger = winston.createLogger({
    level: 'info',
    format: winston.format.json(),
    // @ts-ignore
    transports: [osTransport],
  });

  // Compulsory error handling
  logger.on('error', (error) => {
    // eslint-disable-next-line
    console.log('error', error);
    // serverLog(error, true);
  });

  globalLogger = logger;
}

function openSearchLogger() {
  if (process.client) {
    return null;
  }

  if (process.server) {
    initLogger();
  }

  return globalLogger || null;
}

export { openSearchLogger };
