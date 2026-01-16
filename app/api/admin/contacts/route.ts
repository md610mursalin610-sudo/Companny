import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSupabaseAdmin } from '@/lib/supabaseServer';
import { ADMIN_COOKIE_NAME, getAdminSessionToken } from '@/lib/adminAuth';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  let expected: string;
  try {
    expected = getAdminSessionToken();
  } catch {
    return NextResponse.json({ ok: false, error: 'Server misconfigured' }, { status: 500 });
  }

  if (!token || token !== expected) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);

    if (error) {
      const fallback = await supabase.from('contacts').select('*').limit(200);
      if (fallback.error) {
        return NextResponse.json({ ok: false, error: 'Database query failed' }, { status: 500 });
      }
      return NextResponse.json({ ok: true, data: fallback.data ?? [] });
    }

    return NextResponse.json({ ok: true, data: data ?? [] });
  } catch {
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
