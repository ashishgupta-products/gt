import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { aiSolveQuestions } from '@/lib/aiParser';

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || (session.role !== 'CREATOR' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized: Creator access required' }, { status: 401 });
    }

    const { questions, apiKey } = await req.json();

    if (!Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json({ error: 'Questions array is required' }, { status: 400 });
    }

    const solutions = await aiSolveQuestions(questions, apiKey);

    return NextResponse.json({
      success: true,
      solutions,
    });
  } catch (error: unknown) {
    console.error('AI solve error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to solve questions' },
      { status: 500 }
    );
  }
}

