import { NextResponse } from 'next/server';
import { getCookieConfig } from '@/lib/auth';

export async function POST() {
  const cookie = getCookieConfig();
  const response = NextResponse.json({ success: true });
  response.cookies.delete(cookie.name);
  return response;
}

