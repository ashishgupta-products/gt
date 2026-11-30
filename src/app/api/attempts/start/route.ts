import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Please log in to attempt this test' }, { status: 401 });
    }

    const { testId, code } = await req.json();

    const test = await prisma.test.findFirst({
      where: {
        OR: [
          ...(testId ? [{ id: testId }] : []),
          ...(code ? [{ code: code.toUpperCase() }] : []),
        ],
      },
      include: {
        questions: {
          orderBy: { orderIndex: 'asc' },
          include: {
            options: { orderBy: { key: 'asc' } },
          },
        },
      },
    });

    if (!test) {
      return NextResponse.json({ error: 'Test not found' }, { status: 404 });
    }

    if (test.status !== 'PUBLISHED' && test.creatorId !== session.id) {
      return NextResponse.json({ error: 'This test is not currently published.' }, { status: 403 });
    }

    // Check for existing attempt
    let attempt = await prisma.attempt.findFirst({
      where: {
        testId: test.id,
        studentId: session.id,
      },
      include: {
        answers: true,
      },
    });

    if (!attempt) {
      attempt = await prisma.attempt.create({
        data: {
          testId: test.id,
          studentId: session.id,
          startTime: new Date(),
        },
        include: {
          answers: true,
        },
      });
    }

    // Sanitize questions if not submitted yet
    const sanitizedQuestions = test.questions.map((q) => ({
      id: q.id,
      orderIndex: q.orderIndex,
      questionText: q.questionText,
      imageUrl: q.imageUrl,
      subject: q.subject,
      topic: q.topic,
      options: q.options.map((o) => ({ id: o.id, key: o.key, text: o.text })),
      correctOption: attempt?.isSubmitted ? q.correctOption : undefined,
      explanation: attempt?.isSubmitted ? q.explanation : undefined,
    }));

    return NextResponse.json({
      attempt: {
        id: attempt.id,
        testId: test.id,
        startTime: attempt.startTime,
        isSubmitted: attempt.isSubmitted,
        score: attempt.score,
        answers: attempt.answers.map((a) => ({ questionId: a.questionId, selectedKey: a.selectedKey })),
      },
      test: {
        id: test.id,
        title: test.title,
        description: test.description,
        code: test.code,
        durationMinutes: test.durationMinutes,
        positiveMark: test.positiveMark,
        negativeMark: test.negativeMark,
        questions: sanitizedQuestions,
      },
    });
  } catch (error: unknown) {
    console.error('Start attempt error:', error);
    return NextResponse.json({ error: 'Failed to start test attempt' }, { status: 500 });
  }
}

