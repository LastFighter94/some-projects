export function copyToClipboard(text: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // Проверяем доступность Clipboard API
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      navigator.clipboard
        .writeText(text)
        .then(() => resolve())
        .catch((err) => reject(err));
      return;
    }

    // Фоллбек для Safari / HTTP / старых браузеров
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);

      textarea.select();
      document.execCommand('copy');

      textarea.remove();
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}
