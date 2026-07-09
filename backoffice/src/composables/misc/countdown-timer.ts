import { ref, computed, onUnmounted } from 'vue';
import dayjs from 'dayjs';

/**
 * Интерфейс для опций таймера обратного отсчета
 */
interface CountdownOptions {
  /** Начальное количество минут (по умолчанию 25) */
  initialMinutes?: number
  /** Начальное количество секунд (по умолчанию 30) */
  initialSeconds?: number
  /** Интервал обновления в миллисекундах (по умолчанию 1000мс = 1 секунда) */
  interval?: number
  /** Автоматически запустить таймер при инициализации (по умолчанию false) */
  autoStart?: boolean
  /** Функция обратного вызова, которая выполняется при завершении отсчета */
  onComplete?: () => void
}

/**
 * Хук для таймера обратного отсчета
 * @param options - Опции для настройки таймера
 * @returns Объект с состоянием и методами управления таймером
 */
export function useCountdown(options: CountdownOptions = {}) {
  const {
    initialMinutes = 25,
    initialSeconds = 30,
    interval = 1000,
    autoStart = false,
    onComplete = () => {},
  } = options;

  /** Общее начальное количество секунд */
  const initialTotalSeconds = initialMinutes * 60 /* секунд */ + initialSeconds;

  // Ограничение на 60 минут максимально возможно
  // в противном случае нужно обработать еще часы при выводе таймера
  if (initialTotalSeconds > 60 /* минут */ * 60 /* секунд */) {
    throw new Error('Невалидные настройки таймера, мак. – 60 минут');
  }

  /** Оставшееся количество секунд */
  const remainingSeconds = ref(initialTotalSeconds);

  /** Ссылка на идентификатор таймера */
  const timer = ref<number | null>(null);

  /** Флаг, указывающий, запущен ли таймер */
  const isRunning = ref(false);

  /** Флаг, указывающий, завершен ли отсчет */
  const isCompleted = ref(false);

  /** Вычисляемое свойство для получения минут */
  const minutes = computed(() => Math.floor(remainingSeconds.value / 60));

  /** Вычисляемое свойство для получения секунд */
  const seconds = computed(() => remainingSeconds.value % 60);

  const lastActive = ref(Date.now()); // Store the time when the window was last active

  /**
   * Вычисляемое свойство для форматированного отображения времени (ММ:СС)
   */
  const formattedTime = computed(() => {
    const minutesVal = minutes.value.toString().padStart(2, '0');
    const secondsVal = seconds.value.toString().padStart(2, '0');

    return `${minutesVal}:${secondsVal}`;
  });

  /**
   * Останавливает таймер
   */
  function stop() {
    if (timer.value !== null) {
      clearInterval(timer.value);
      timer.value = null;
    }
    isRunning.value = false;
  }

  /**
   * Запускает таймер обратного отсчета
   */
  function start() {
    if (isRunning.value || isCompleted.value) {
      return;
    }

    // Если таймер начинается с 0, сразу отмечаем его как завершенный
    if (remainingSeconds.value <= 0) {
      isCompleted.value = true;
      onComplete();
      return;
    }

    isRunning.value = true;

    timer.value = window.setInterval(() => {
      const now = Date.now();
      const timeElapsed = parseInt(String((now - lastActive.value) / 1000), 10);

      remainingSeconds.value -= timeElapsed;
      if (remainingSeconds.value <= 0) {
        stop();
        isCompleted.value = true;
        onComplete();
      }

      lastActive.value = now; // Update last active time
    }, interval);

    document.addEventListener('visibilitychange', handleVisibilityChange);
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      // Window lost focus or tab switched, pause the timer
      stop();
      // console.log('lastActive.value', lastActive.value);
      // console.log('Timer paused due to window being hidden.');
    } else {
      // Window regained focus, resume the timer, restarting the lastActive
      start(); // Re-establish interval
      // console.log('lastActive.value', lastActive.value);
      // console.log('Timer resumed due to window being visible.');
    }
  }

  /**
   * Приостанавливает таймер
   */
  function pause() {
    if (isRunning.value) {
      stop();
    }
  }

  /**
   * Возобновляет работу таймера после паузы
   */
  function resume() {
    if (!isRunning.value && !isCompleted.value) {
      start();
    }
  }

  /**
   * Сбрасывает таймер в начальное состояние
   */
  function reset() {
    stop();
    remainingSeconds.value = initialTotalSeconds;
    isCompleted.value = false;
  }

  // Очистка таймера при размонтировании компонента
  onUnmounted(() => {
    stop();
  });

  // Автоматический запуск, если указан в опциях
  if (autoStart) {
    start();
  }

  return {
    remainingSeconds,
    minutes,
    seconds,
    formattedTime,
    isRunning,
    isCompleted,
    start,
    pause,
    resume,
    reset,
  };
}

export function getRemainingTimer(datetime: string) {
  const now = dayjs();
  const expiration = dayjs(datetime);

  const diffInSeconds = expiration.diff(now, 'second');
  const isExpired = diffInSeconds <= 0;

  const absDiff = Math.abs(diffInSeconds);

  const minutes = Math.floor(absDiff / 60);
  const seconds = absDiff % 60;

  return {
    minutes,
    seconds,
    isExpired,
  };
}
