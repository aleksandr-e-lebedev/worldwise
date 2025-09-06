/* Fake delay */
export function sleep(ms = Math.random() * 800) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}
