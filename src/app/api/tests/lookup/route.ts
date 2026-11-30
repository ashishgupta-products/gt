import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get('code')?.trim().toUpperCase();

    if (!code) {
      return NextResponse.json({ error: 'Test code is required' }, { status: 400 });
    }

    const test = await prisma.test.findUnique({
      where: { code },
      select: {
        id: true,
        title: true,
        description: true,
        code: true,
        durationMinutes: true,
        positiveMark: true,
        negativeMark: true,
        status: true,
        createdAt: true,
        creator: { select: { name: true } },
        _count: { select: { questions: true } },
      },
    });

    if (!test) {
      return NextResponse.json({ error: 'Test not found. Please verify the code.' }, { status: 404 });
    }

    return NextResponse.json({ test });
  } catch (error: unknown) {
    console.error('Test lookup error:', error);
    return NextResponse.json({ error: 'Failed to lookup test' }, { status: 500 });
  }
}

