import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';

export function matches(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function sign(expiry: string) {
  return createHmac('sha256', process.env.ADMIN_PASSWORD!).update('marine:' + expiry).digest('hex');
}
export async function admin() {
  const token = (await cookies()).get('marine_session')?.value;
  if (!token || !process.env.ADMIN_PASSWORD) return false;
  const [expiry, signature] = token.split('.');
  return Number(expiry) > Date.now() && matches(signature || '', sign(expiry));
}
