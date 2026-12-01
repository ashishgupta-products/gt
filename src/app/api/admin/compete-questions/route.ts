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
    const goalFilter = searchParams.get('goal') || 'ALL';
    const difficultyFilter = searchParams.get('difficulty') || 'ALL';
    const query = (searchParams.get('q') || '').trim().toLowerCase();

    const where: Record<string, string> = {};
    if (goalFilter !== 'ALL') where.goal = goalFilter;
    if (difficultyFilter !== 'ALL') where.difficulty = difficultyFilter;

    const questions = await prisma.competeQuestion.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    const filtered = query
      ? questions.filter(
          (q) =>
            q.questionText.toLowerCase().includes(query) ||
            (q.subject || '').toLowerCase().includes(query) ||
            (q.topic || '').toLowerCase().includes(query)
        )
      : questions;

    return NextResponse.json({ questions: filtered });
  } catch (error: unknown) {
    console.error('Admin list compete questions error:', error);
    return NextResponse.json({ error: 'Failed to fetch Compete QBank' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const {
      goal,
      prof,
      difficulty,
      questionText,
      subject,
      topic,
      options,
      correctOption,
      explanation,
    } = await req.json();

    if (!questionText?.trim() || !Array.isArray(options) || options.length < 2 || !correctOption) {
      return NextResponse.json(
        { error: 'Question stem, at least 2 options, and correctOption are required' },
        { status: 400 }
      );
    }

    const created = await prisma.competeQuestion.create({
      data: {
        goal: goal || 'MEDICAL_PG',
        prof: prof || 'ALL',
        difficulty: difficulty || 'MEDIUM',
        questionText: questionText.trim(),
        subject: subject?.trim() || null,
        topic: topic?.trim() || null,
        options: JSON.stringify(options),
        correctOption: String(correctOption).toUpperCase(),
        explanation: explanation?.trim() || null,
      },
    });

    return NextResponse.json({ success: true, question: created });
  } catch (error: unknown) {
    console.error('Admin create compete question error:', error);
    return NextResponse.json({ error: 'Failed to add Compete question' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Question id is required' }, { status: 400 });
    }

    await prisma.competeQuestion.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Admin delete compete question error:', error);
    return NextResponse.json({ error: 'Failed to delete Compete question' }, { status: 500 });
  }
}
