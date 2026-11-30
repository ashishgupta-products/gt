import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: attemptId } = await params;
    const session = await getSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const attempt = await prisma.attempt.findUnique({
      where: { id: attemptId },
      include: {
        test: {
          include: {
            creator: { select: { name: true } },
            questions: {
              orderBy: { orderIndex: 'asc' },
              include: {
                options: { orderBy: { key: 'asc' } },
              },
            },
          },
        },
        answers: true,
        student: { select: { id: true, name: true, email: true } },
      },
    });

    if (!attempt) {
      return NextResponse.json({ error: 'Attempt not found' }, { status: 404 });
    }

    const isOwner = attempt.studentId === session.id;
    const isCreator = attempt.test.creatorId === session.id;

    if (!isOwner && !isCreator) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // Calculate current rank among all submitted attempts for this test
    let rank = null;
    let percentile = null;

    if (attempt.isSubmitted) {
      const allAttempts = await prisma.attempt.findMany({
        where: { testId: attempt.testId, isSubmitted: true },
        orderBy: [{ score: 'desc' }, { timeTakenSeconds: 'asc' }],
        select: { id: true },
      });

      const total = allAttempts.length;
      const rankIdx = allAttempts.findIndex((a) => a.id === attempt.id);
      if (rankIdx !== -1) {
        rank = rankIdx + 1;
        percentile = total > 1 ? parseFloat((((total - rank) / (total - 1)) * 100).toFixed(1)) : 100;
      }
    }

    return NextResponse.json({
      attempt,
      rank,
      percentile,
    });
  } catch (error: unknown) {
    console.error('Fetch attempt error:', error);
    return NextResponse.json({ error: 'Failed to fetch attempt details' }, { status: 500 });
  }
}

