export function fakeAwait(duration = 1000): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(() => resolve(), duration); // Ensure no return from executor
  });
}
