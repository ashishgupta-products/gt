import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getSession();

    const test = await prisma.test.findUnique({
      where: { id },
      include: {
        creator: { select: { id: true, name: true, email: true } },
        questions: {
          orderBy: { orderIndex: 'asc' },
          include: {
            options: {
              orderBy: { key: 'asc' },
            },
          },
        },
        _count: { select: { attempts: true, questions: true } },
      },
    });

    if (!test) {
      return NextResponse.json({ error: 'Test not found' }, { status: 404 });
    }

    const isCreator = session && (session.id === test.creatorId || session.role === 'ADMIN');

    // Check if current user has already submitted an attempt
    let studentAttempt = null;
    if (session && !isCreator) {
      studentAttempt = await prisma.attempt.findFirst({
        where: {
          testId: test.id,
          studentId: session.id,
          isSubmitted: true,
        },
      });
    }

    // If neither creator nor has submitted an attempt, sanitize answers for test integrity
    const canSeeAnswers = isCreator || Boolean(studentAttempt);

    const sanitizedQuestions = test.questions.map((q) => ({
      id: q.id,
      orderIndex: q.orderIndex,
      questionText: q.questionText,
      imageUrl: q.imageUrl,
      subject: q.subject,
      topic: q.topic,
      options: q.options.map((o) => ({ id: o.id, key: o.key, text: o.text })),
      correctOption: canSeeAnswers ? q.correctOption : undefined,
      explanation: canSeeAnswers ? q.explanation : undefined,
      isAiSolved: canSeeAnswers ? q.isAiSolved : undefined,
    }));

    return NextResponse.json({
      test: {
        ...test,
        questions: sanitizedQuestions,
        isCreator,
        hasSubmitted: Boolean(studentAttempt),
      },
    });
  } catch (error: unknown) {
    console.error('Fetch test details error:', error);
    return NextResponse.json({ error: 'Failed to fetch test' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getSession();

    if (!session || (session.role !== 'CREATOR' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized: Creator access required' }, { status: 401 });
    }

    const test = await prisma.test.findUnique({ where: { id } });
    if (!test || (test.creatorId !== session.id && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Test not found or permission denied' }, { status: 404 });
    }

    const { title, description, durationMinutes, positiveMark, negativeMark, status, questions } =
      await req.json();

    const updated = await prisma.$transaction(async (tx) => {
      const t = await tx.test.update({
        where: { id },
        data: {
          title: title !== undefined ? title : test.title,
          description: description !== undefined ? description : test.description,
          durationMinutes: durationMinutes !== undefined ? parseInt(durationMinutes, 10) : test.durationMinutes,
          positiveMark: positiveMark !== undefined ? parseFloat(positiveMark) : test.positiveMark,
          negativeMark: negativeMark !== undefined ? parseFloat(negativeMark) : test.negativeMark,
          status: status !== undefined ? status : test.status,
        },
      });

      // If updated questions provided, replace them
      if (Array.isArray(questions)) {
        await tx.question.deleteMany({ where: { testId: id } });

        for (let i = 0; i < questions.length; i++) {
          const q = questions[i];
          const newQ = await tx.question.create({
            data: {
              testId: id,
              orderIndex: i + 1,
              questionText: q.questionText,
              explanation: q.explanation || null,
              correctOption: q.correctOption || null,
              imageUrl: q.imageUrl || null,
              subject: q.subject || null,
              topic: q.topic || null,
              isAiSolved: Boolean(q.isAiSolved),
            },
          });

          if (Array.isArray(q.options)) {
            for (const opt of q.options) {
              await tx.option.create({
                data: {
                  questionId: newQ.id,
                  key: opt.key,
                  text: opt.text,
                },
              });
            }
          }
        }
      }

      return t;
    });

    return NextResponse.json({ success: true, test: updated });
  } catch (error: unknown) {
    console.error('Update test error:', error);
    return NextResponse.json({ error: 'Failed to update test' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getSession();

    if (!session || (session.role !== 'CREATOR' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const test = await prisma.test.findUnique({ where: { id } });
    if (!test || (test.creatorId !== session.id && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Test not found or access denied' }, { status: 404 });
    }

    await prisma.test.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Delete test error:', error);
    return NextResponse.json({ error: 'Failed to delete test' }, { status: 500 });
  }
}

