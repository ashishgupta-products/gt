import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    // Resolve test either by ID or by Code
    const test = await prisma.test.findFirst({
      where: {
        OR: [{ id }, { code: id.toUpperCase() }],
      },
      select: {
        id: true,
        title: true,
        description: true,
        code: true,
        durationMinutes: true,
        positiveMark: true,
        negativeMark: true,
        createdAt: true,
        creator: { select: { name: true } },
        _count: { select: { questions: true } },
      },
    });

    if (!test) {
      return NextResponse.json({ error: 'Test not found' }, { status: 404 });
    }

    // Fetch all submitted attempts for this test, ordered by:
    // 1. Score (DESC)
    // 2. Time taken (ASC)
    // 3. Submit time (ASC)
    const attempts = await prisma.attempt.findMany({
      where: {
        testId: test.id,
        isSubmitted: true,
      },
      include: {
        student: { select: { id: true, name: true, email: true } },
      },
      orderBy: [
        { score: 'desc' },
        { timeTakenSeconds: 'asc' },
        { submitTime: 'asc' },
      ],
    });

    const totalAttempts = attempts.length;
    const totalScoreSum = attempts.reduce((acc, a) => acc + a.score, 0);
    const averageScore = totalAttempts > 0 ? (totalScoreSum / totalAttempts).toFixed(1) : 0;
    const highestScore = totalAttempts > 0 ? attempts[0].score : 0;

    // Compute rank and percentiles
    const rankedLeaderboard = attempts.map((attempt, index) => {
      const rank = index + 1;
      // Percentile formula: ((total - rank) / total) * 100
      const percentile = totalAttempts > 1 ? (((totalAttempts - rank) / (totalAttempts - 1)) * 100).toFixed(1) : '100.0';
      const accuracy =
        attempt.correctCount + attempt.incorrectCount > 0
          ? ((attempt.correctCount / (attempt.correctCount + attempt.incorrectCount)) * 100).toFixed(1)
          : '0.0';

      return {
        rank,
        attemptId: attempt.id,
        studentId: attempt.studentId,
        studentName: attempt.student.name,
        score: attempt.score,
        correctCount: attempt.correctCount,
        incorrectCount: attempt.incorrectCount,
        unattemptedCount: attempt.unattemptedCount,
        timeTakenSeconds: attempt.timeTakenSeconds,
        percentile: parseFloat(percentile),
        accuracy: parseFloat(accuracy),
        submitTime: attempt.submitTime,
      };
    });

    return NextResponse.json({
      test,
      stats: {
        totalAttempts,
        averageScore: Number(averageScore),
        highestScore,
        questionCount: test._count.questions,
      },
      leaderboard: rankedLeaderboard,
    });
  } catch (error: unknown) {
    console.error('Leaderboard error:', error);
    return NextResponse.json({ error: 'Failed to load leaderboard' }, { status: 500 });
  }
}

