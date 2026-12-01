import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword, createToken, getCookieConfig } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    let targetRole: 'ADMIN' | 'CREATOR' | 'STUDENT' = 'STUDENT';
    try {
      const body = await req.json();
      if (body?.role === 'CREATOR') {
        targetRole = 'CREATOR';
      } else if (body?.role === 'ADMIN') {
        targetRole = 'ADMIN';
      }
    } catch {
      // Default to STUDENT if no body or JSON error
    }

    const email =
      targetRole === 'ADMIN'
        ? 'admin@grandtest.io'
        : targetRole === 'CREATOR'
        ? 'creator@grandtest.io'
        : 'student@grandtest.io';

    const name =
      targetRole === 'ADMIN'
        ? 'GrandTest Admin'
        : targetRole === 'CREATOR'
        ? 'Prof. Alan Turing'
        : 'Alex Johnson';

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
          isPremium: targetRole === 'ADMIN',
        },
      });
    } else if (user.role !== targetRole) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { role: targetRole },
      });
    }

    const token = createToken({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role as 'ADMIN' | 'CREATOR' | 'STUDENT',
    });

    const cookie = getCookieConfig();
    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isPremium: user.isPremium,
      },
    });

    response.cookies.set(cookie.name, token, cookie.options);
    return response;
  } catch (error: unknown) {
    console.error('Demo login error:', error);
    return NextResponse.json({ error: 'Failed to authenticate demo user' }, { status: 500 });
  }
}
