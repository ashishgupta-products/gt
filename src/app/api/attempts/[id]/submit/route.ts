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

    const attempt = await prisma.attempt.findUnique({
      where: { id: attemptId },
      include: {
        test: {
          include: {
            questions: true,
          },
        },
        answers: true,
      },
    });

    if (!attempt || attempt.studentId !== session.id) {
      return NextResponse.json({ error: 'Attempt not found or unauthorized' }, { status: 404 });
    }

    if (attempt.isSubmitted) {
      return NextResponse.json({
        message: 'Already submitted',
        attemptId: attempt.id,
        score: attempt.score,
      });
    }

    const submitTime = new Date();
    const timeTakenSeconds = Math.max(
      1,
      Math.round((submitTime.getTime() - new Date(attempt.startTime).getTime()) / 1000)
    );

    const questions = attempt.test.questions;
    const answerMap = new Map(attempt.answers.map((a) => [a.questionId, a.selectedKey]));

    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    // Evaluate answers
    for (const q of questions) {
      const selected = answerMap.get(q.id);
      if (!selected) {
        unattemptedCount++;
      } else if (q.correctOption && selected.toUpperCase() === q.correctOption.toUpperCase()) {
        correctCount++;
        await prisma.studentAnswer.upsert({
          where: { attemptId_questionId: { attemptId, questionId: q.id } },
          update: { isCorrect: true },
          create: { attemptId, questionId: q.id, selectedKey: selected, isCorrect: true },
        });
      } else {
        incorrectCount++;
        await prisma.studentAnswer.upsert({
          where: { attemptId_questionId: { attemptId, questionId: q.id } },
          update: { isCorrect: false },
          create: { attemptId, questionId: q.id, selectedKey: selected, isCorrect: false },
        });
      }
    }

    const rawScore =
      correctCount * attempt.test.positiveMark - incorrectCount * attempt.test.negativeMark;
    const finalScore = parseFloat(rawScore.toFixed(2));

    const updatedAttempt = await prisma.attempt.update({
      where: { id: attemptId },
      data: {
        isSubmitted: true,
        submitTime,
        timeTakenSeconds,
        score: finalScore,
        correctCount,
        incorrectCount,
        unattemptedCount,
      },
    });

    return NextResponse.json({
      success: true,
      attempt: updatedAttempt,
      testCode: attempt.test.code,
    });
  } catch (error: unknown) {
    console.error('Submit test error:', error);
    return NextResponse.json({ error: 'Failed to submit test' }, { status: 500 });
  }
}

