import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';

function generateUniqueCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'GT';
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function GET(req: Request) {
  try {
    const session = await getSession();
    const { searchParams } = new URL(req.url);
    const scope = searchParams.get('scope') || 'mine';

    if (scope === 'public') {
      const tests = await prisma.test.findMany({
        where: { status: 'PUBLISHED' },
        include: {
          creator: { select: { name: true } },
          _count: { select: { questions: true, attempts: true } },
        },
        orderBy: { createdAt: 'desc' },
      });
      return NextResponse.json({ tests });
    }

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.role === 'CREATOR' || session.role === 'ADMIN') {
      const tests = await prisma.test.findMany({
        where: session.role === 'ADMIN' ? {} : { creatorId: session.id },
        include: {
          _count: { select: { questions: true, attempts: true } },
        },
        orderBy: { createdAt: 'desc' },
      });
      return NextResponse.json({ tests });
    } else {
      // Student: list tests they have attempted
      const attempts = await prisma.attempt.findMany({
        where: { studentId: session.id },
        include: {
          test: {
            include: {
              creator: { select: { name: true } },
              _count: { select: { questions: true } },
            },
          },
        },
        orderBy: { startTime: 'desc' },
      });
      return NextResponse.json({ attempts });
    }
  } catch (error: unknown) {
    console.error('List tests error:', error);
    return NextResponse.json({ error: 'Failed to fetch tests' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || (session.role !== 'CREATOR' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized: Creator access required' }, { status: 401 });
    }

    const { title, description, durationMinutes, positiveMark, negativeMark, questions, status } =
      await req.json();

    if (!title || !questions || !Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json({ error: 'Title and at least one question are required' }, { status: 400 });
    }

    // Generate unique test code
    let code = generateUniqueCode();
    let collision = await prisma.test.findUnique({ where: { code } });
    while (collision) {
      code = generateUniqueCode();
      collision = await prisma.test.findUnique({ where: { code } });
    }

    const test = await prisma.$transaction(async (tx) => {
      const createdTest = await tx.test.create({
        data: {
          title: title.trim(),
          description: description?.trim() || null,
          code,
          durationMinutes: parseInt(durationMinutes, 10) || 30,
          positiveMark: parseFloat(positiveMark) || 1.0,
          negativeMark: parseFloat(negativeMark) || 0.0,
          status: status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT',
          creatorId: session.id,
        },
      });

      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        const createdQuestion = await tx.question.create({
          data: {
            testId: createdTest.id,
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
                questionId: createdQuestion.id,
                key: opt.key,
                text: opt.text,
              },
            });
          }
        }
      }

      return createdTest;
    });

    return NextResponse.json({ success: true, test });
  } catch (error: unknown) {
    console.error('Create test error:', error);
    return NextResponse.json({ error: 'Failed to create test' }, { status: 500 });
  }
}

