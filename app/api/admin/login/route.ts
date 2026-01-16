import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, getAdminPassword, getAdminSessionToken } from '@/lib/adminAuth';

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const password = typeof body?.password === 'string' ? body.password : '';

  let expected: string;
  let sessionToken: string;
  try {
    expected = getAdminPassword();
    sessionToken = getAdminSessionToken();
  } catch (err) {
    console.error('Admin login misconfigured:', err);
    return NextResponse.json({ ok: false, error: 'Server misconfigured' }, { status: 500 });
  }

  if (!password || password.trim() !== expected) {
    return NextResponse.json({ ok: false, error: 'Invalid password' }, { status: 401 });
  }

  try {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    console.error('Admin login failed:', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
