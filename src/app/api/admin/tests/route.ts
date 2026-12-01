import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const statusFilter = searchParams.get('status') || 'ALL';
    const query = (searchParams.get('q') || '').trim().toLowerCase();

    const tests = await prisma.test.findMany({
      where: statusFilter !== 'ALL' ? { status: statusFilter } : undefined,
      include: {
        creator: { select: { id: true, name: true, email: true } },
        _count: { select: { questions: true, attempts: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    const filtered = query
      ? tests.filter(
          (t) =>
            t.title.toLowerCase().includes(query) ||
            t.code.toLowerCase().includes(query) ||
            t.creator.name.toLowerCase().includes(query) ||
            t.creator.email.toLowerCase().includes(query)
        )
      : tests;

    return NextResponse.json({ tests: filtered });
  } catch (error: unknown) {
    console.error('Admin list tests error:', error);
    return NextResponse.json({ error: 'Failed to fetch platform tests' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { testId, status } = await req.json();
    if (!testId || !['PUBLISHED', 'DRAFT', 'ARCHIVED'].includes(status)) {
      return NextResponse.json({ error: 'Valid testId and status are required' }, { status: 400 });
    }

    if (status === 'PUBLISHED') {
      const qCount = await prisma.question.count({ where: { testId } });
      if (qCount === 0) {
        return NextResponse.json({ error: 'Cannot publish a test with 0 questions' }, { status: 400 });
      }
    }

    const updated = await prisma.test.update({
      where: { id: testId },
      data: { status },
    });

    return NextResponse.json({ success: true, test: updated });
  } catch (error: unknown) {
    console.error('Admin update test error:', error);
    return NextResponse.json({ error: 'Failed to update test' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const testId = searchParams.get('id');
    if (!testId) {
      return NextResponse.json({ error: 'Test id query param is required' }, { status: 400 });
    }

    await prisma.test.delete({ where: { id: testId } });
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Admin delete test error:', error);
    return NextResponse.json({ error: 'Failed to delete test' }, { status: 500 });
  }
}
