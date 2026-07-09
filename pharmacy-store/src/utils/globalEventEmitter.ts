/**
 * Логика скопирована почти у tiny-emitter, но убрано, что не используем и слегка доработана
 * */

const LISTENERS = 'listeners';

interface Listeners {
  [key: string]: Set<(data: any) => void>;
}

/**
 * Простейший эмиттер
 * */
class GlobalEventEmitter {
  // width: number;
  listeners: Listeners;

  constructor() {
    /**
     * Список слушателей
     * */
    this[LISTENERS] = {} as Listeners;
  }

  on(name: string, callback: (params?: any) => void) {
    const listeners = this[LISTENERS];
    if (!listeners[name]) {
      listeners[name] = new Set();
    }

    listeners[name].add(callback);
    return this;
  }

  emit(name: string, data?: any) {
    const listeners = this[LISTENERS];
    if (!listeners[name]) {
      return this;
    }

    // eslint-disable-next-line no-restricted-syntax
    for (const listener of listeners[name]) {
      listener(data);
    }
    return this;
  }

  off(name: string, callback: (params?: any) => void) {
    const listeners = this[LISTENERS];
    if (!listeners[name]) {
      return this;
    }

    listeners[name].delete(callback);
    return this;
  }
}

const emitter = new GlobalEventEmitter();

export default emitter;
