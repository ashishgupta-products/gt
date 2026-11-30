import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword, createToken, getCookieConfig } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    let targetRole: 'CREATOR' | 'STUDENT' = 'STUDENT';
    try {
      const body = await req.json();
      if (body?.role === 'CREATOR') {
        targetRole = 'CREATOR';
      }
    } catch {
      // Default to STUDENT if no body or JSON error
    }

    const email = targetRole === 'CREATOR' ? 'creator@grandtest.io' : 'student@grandtest.io';
    const name = targetRole === 'CREATOR' ? 'Prof. Alan Turing' : 'Alex Johnson';

    // Ensure the demo user exists in the database
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      const hashedPassword = await hashPassword('password123');
      user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role: targetRole,
        },
      });
    }

    const token = createToken({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role as 'CREATOR' | 'STUDENT',
    });

    const cookie = getCookieConfig();
    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

    response.cookies.set(cookie.name, token, cookie.options);
    return response;
  } catch (error: unknown) {
    console.error('Demo login error:', error);
    return NextResponse.json({ error: 'Failed to authenticate demo user' }, { status: 500 });
  }
}
