export function getApiErrorMessage(err: any): string {
  const payload = err?.error;

  if (typeof payload === 'string') return payload;

  const msg =
    payload?.message ||
    payload?.error ||
    payload?.msg ||
    payload?.detail ||
    err?.message;

  if (Array.isArray(msg)) return msg.join(', ');

  return typeof msg === 'string' ? msg : '';
}
