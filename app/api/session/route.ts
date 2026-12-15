import { cookies } from 'next/headers';
import { matches, sign } from '../../auth';
import { sameOrigin } from '../../storage';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  const form = await req.formData();
  const jar = await cookies();
  if (form.has('logout')) {
    jar.delete('marine_session');
  } else {
    const secret = process.env.ADMIN_PASSWORD;
    if (!secret || !matches(String(form.get('password') || ''), secret)) {
      return new Response('관리자 비밀번호를 확인해 주세요.', { status: 403, headers: {'Content-Type':'text/plain; charset=utf-8'} });
    }
    const expiry = String(Date.now() + 8 * 3600000);
    jar.set('marine_session', expiry + '.' + sign(expiry), {
      httpOnly: true, sameSite: 'strict', path: '/', maxAge: 28800,
      secure: req.headers.get('origin')?.startsWith('https:') ?? false
    });
  }
  return new Response(null, { status: 303, headers: { Location: '/admin' } });
}
