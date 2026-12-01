import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getSession();

    if (!session || (session.role !== 'CREATOR' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized: Creator access required' }, { status: 401 });
    }

    const test = await prisma.test.findUnique({
      where: { id },
      include: { _count: { select: { questions: true } } },
    });

    if (!test || (test.creatorId !== session.id && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Test not found or access denied' }, { status: 404 });
    }

    if (test._count.questions === 0) {
      return NextResponse.json({ error: 'Cannot publish a test with 0 questions.' }, { status: 400 });
    }

    const newStatus = test.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    const updated = await prisma.test.update({
      where: { id },
      data: { status: newStatus },
    });

    return NextResponse.json({ success: true, status: updated.status });
  } catch (error: unknown) {
    console.error('Toggle publish status error:', error);
    return NextResponse.json({ error: 'Failed to update test status' }, { status: 500 });
  }
}

