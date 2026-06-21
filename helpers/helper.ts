export function formatTimestamp(ts = Date.now()): string {
  const d = new Date(ts);
  return d.toISOString();
}

export function wait(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}
