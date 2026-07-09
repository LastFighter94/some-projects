export const noop = (...args: unknown[]): void => {
  void args;
};

export const noopAsync = async (...args: unknown[]): Promise<void> => {
  void args;
};
