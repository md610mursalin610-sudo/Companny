import { NextRequest } from 'next/server';

export const ADMIN_COOKIE_NAME = 'syed_admin_session';

export function getAdminSessionToken() {
  const token = process.env.ADMIN_SESSION_TOKEN?.trim();
  if (!token) {
    throw new Error('Missing ADMIN_SESSION_TOKEN');
  }
  return token;
}

export function getAdminPassword() {
  const pw = process.env.ADMIN_PASSWORD?.trim();
  if (!pw) {
    throw new Error('Missing ADMIN_PASSWORD');
  }
  return pw;
}

export function isAdminAuthed(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;

  try {
    return token === getAdminSessionToken();
  } catch {
    return false;
  }
}
