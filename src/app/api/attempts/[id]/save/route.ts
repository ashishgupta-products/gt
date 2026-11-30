import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: attemptId } = await params;
    const session = await getSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { questionId, selectedKey } = await req.json();

    const attempt = await prisma.attempt.findUnique({
      where: { id: attemptId },
    });

    if (!attempt || attempt.studentId !== session.id) {
      return NextResponse.json({ error: 'Attempt not found or unauthorized' }, { status: 404 });
    }

    if (attempt.isSubmitted) {
      return NextResponse.json({ error: 'Attempt already submitted' }, { status: 400 });
    }

    // Upsert student answer
    const answer = await prisma.studentAnswer.upsert({
      where: {
        attemptId_questionId: {
          attemptId,
          questionId,
        },
      },
      update: {
        selectedKey: selectedKey || null,
      },
      create: {
        attemptId,
        questionId,
        selectedKey: selectedKey || null,
      },
    });

    return NextResponse.json({ success: true, answer });
  } catch (error: unknown) {
    console.error('Save answer error:', error);
    return NextResponse.json({ error: 'Failed to save answer' }, { status: 500 });
  }
}

