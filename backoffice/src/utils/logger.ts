import type { ComponentPublicInstance } from 'vue';

/**
 * Уровни логирования, доступные в системе.
 */
type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'

/**
 * Тип для аргументов, передаваемых в функции логирования.
 */
type LogArgs = readonly unknown[]

/**
 * Тип для компонента Vue.
 */
type VueComponent = ComponentPublicInstance | null | undefined

/**
 * Интерфейс обработчика ошибок Vue.
 * @param err - Ошибка, которая произошла
 * @param vm - Экземпляр компонента, в котором произошла ошибка
 * @param info - Информация о контексте ошибки
 */
interface VueErrorHandler {
  (err: unknown, vm: ComponentPublicInstance | null | undefined, info: string): void
}

/**
 * Детальная информация о компоненте Vue.
 */
interface ComponentDetails {
  /** Имя компонента */
  name: string
  /** Пропсы компонента */
  props: Record<string, unknown> | null
  /** Данные компонента */
  data: Record<string, unknown> | null
  /** Текущий маршрут */
  route?: string
  /** Информация о родительском компоненте */
  parent: {
    name?: string
    route?: string
  } | null
  /** Корневой компонент */
  rootComponent?: string
}

/**
 * Конфигурация логгера.
 */
interface LoggerConfig {
  /** Флаг отключения вывода логов */
  silent: boolean
  /** Уровни логирования и их приоритеты */
  levels: Record<LogLevel, number>
}

/**
 * Интерфейс логгера.
 */
interface Logger {
  /** Логирование отладочной информации */
  debug: (...args: LogArgs) => void
  /** Логирование информационных сообщений */
  info: (...args: LogArgs) => void
  /** Логирование предупреждений */
  warn: (...args: LogArgs) => void
  /** Логирование ошибок */
  error: (...args: LogArgs) => void
  /** Логирование критических ошибок */
  fatal: (...args: LogArgs) => void
  /** Установка режима тишины (отключение вывода логов) */
  setSilentMode: (silent: boolean) => void
  /** Проверка, находится ли логгер в тихом режиме */
  isSilent: () => boolean
  /** Форматирование ошибок для логирования */
  formatError: (error: unknown) => unknown
  /** Обработчик ошибок Vue */
  vueError: VueErrorHandler
}

/**
 * Базовая конфигурация логгера.
 */
const config: LoggerConfig = {
  silent: import.meta.env.PROD,
  levels: {
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3,
    FATAL: 4,
  },
};

/**
 * Получает текущую временную метку в формате ISO.
 * @returns Строка с временной меткой
 */
const getTimeStamp = (): string => {
  return new Date().toISOString();
};

/**
 * Форматирует ошибку для логирования.
 * @param error - Ошибка для форматирования
 * @returns Отформатированный объект ошибки
 */
const formatError = (error: unknown): unknown => {
  if (error instanceof Error) {
    return {
      message: error.message,
      stack: error.stack,
      name: error.name,
    };
  }
  return error;
};

/**
 * Отправляет ошибку во внешний сервис мониторинга.
 * @param args - Аргументы ошибки для отправки
 */
function reportError(args: LogArgs): void {
  // TODO: добавить логирование во внешний трекер ошибок
  const [error] = args;
  if (error instanceof Error) {
    // logger.info('Call error tracking:', error, ...rest)
  }
}

/**
 * Извлекает подробную информацию о компоненте Vue.
 * @param vm - Экземпляр компонента Vue
 * @returns Объект с детальной информацией о компоненте или null
 */
const getComponentDetails = (vm: VueComponent): ComponentDetails | null => {
  if (!vm) return null;

  return {
    name: vm.$options?.name || 'Anonymous Component',
    props: vm.$props || null,
    data: vm.$data || null,
    route: vm.$route?.path,
    parent: vm.$parent
      ? {
        name: vm.$parent.$options?.name,
        route: vm.$parent.$route?.path,
      }
      : null,
    rootComponent: vm.$root?.$options?.name,
  };
};

/**
 * Создает новый экземпляр логгера.
 * @param initialSilent - Начальное значение режима тишины
 * @returns Экземпляр логгера
 */
function createLogger(initialSilent: boolean = config.silent): Logger {
  let isSilent = initialSilent;

  const loggerImpl: Logger = {
    /**
     * Логирует отладочные сообщения.
     * @param args - Аргументы для логирования
     */
    debug: (...args: LogArgs): void => {
      if (!isSilent) {
        // eslint-disable-next-line
        console.log(`[DEBUG][${getTimeStamp()}]`, ...args);
      }
    },

    /**
     * Логирует информационные сообщения.
     * @param args - Аргументы для логирования
     */
    info: (...args: LogArgs): void => {
      if (!isSilent) {
        // eslint-disable-next-line
        console.info(`[INFO][${getTimeStamp()}]`, ...args);
      }
    },

    /**
     * Логирует предупреждения.
     * @param args - Аргументы для логирования
     */
    warn: (...args: LogArgs): void => {
      if (!isSilent) {
        // eslint-disable-next-line
        console.warn(`[WARN][${getTimeStamp()}]`, ...args);
      }
    },

    /**
     * Логирует ошибки.
     * @param args - Аргументы для логирования
     */
    error: (...args: LogArgs): void => {
      // eslint-disable-next-line
      console.error(`[ERROR][${getTimeStamp()}]`, ...args);
      reportError(args);
    },

    /**
     * Логирует критические ошибки.
     * @param args - Аргументы для логирования
     */
    fatal: (...args: LogArgs): void => {
      // eslint-disable-next-line
      console.error(`[FATAL][${getTimeStamp()}]`, ...args);
      reportError(args);
    },

    /**
     * Устанавливает режим тишины логгера.
     * @param silent - Флаг включения/выключения тихого режима
     */
    setSilentMode: (silent: boolean): void => {
      isSilent = silent;
    },

    /**
     * Обработчик ошибок для Vue приложения.
     * @param err - Ошибка, произошедшая в компоненте
     * @param vm - Экземпляр компонента Vue
     * @param info - Дополнительная информация об ошибке
     */
    vueError: (err: unknown, vm: VueComponent, info: string): void => {
      const timestamp = getTimeStamp();
      const componentDetails = getComponentDetails(vm);

      const error = err instanceof Error ? err : new Error(String(err));

      const errorLog = {
        timestamp,
        error: formatError(error),
        component: componentDetails,
        info,
        environment: {
          userAgent: navigator.userAgent,
          url: window.location.href,
          timestamp: new Date().toISOString(),
        },
      };

      // eslint-disable-next-line
      console.error(`[ERROR][${timestamp}] Vue Error:`, errorLog);

      reportError([
        error,
        {
          type: 'VUE_ERROR',
          componentDetails,
          info,
          environment: errorLog.environment,
        },
      ]);

      if (error instanceof TypeError) {
        loggerImpl.warn('TypeError detected in Vue component:', componentDetails?.name);
      }
    },

    /**
     * Проверяет, находится ли логгер в тихом режиме.
     * @returns Флаг состояния тихого режима
     */
    isSilent: (): boolean => isSilent,

    /**
     * Форматирует ошибку для логирования.
     * @param error - Ошибка для форматирования
     * @returns Отформатированный объект ошибки
     */
    formatError,
  };

  return loggerImpl;
}

/**
 * Синглтон экземпляр логгера.
 */
const logger = createLogger();
Object.freeze(logger);

export { logger };
