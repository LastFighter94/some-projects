/**
 * Создает паузу на указанное количество миллисекунд.
 * @param {number} ms - Количество миллисекунд для паузы.
 * @returns {Promise<void>} - Промис, который резолвится после задержки.
 */
export function pause(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
