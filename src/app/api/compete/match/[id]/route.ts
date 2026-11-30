import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { CompeteQuestionItem } from '@/lib/compete';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const match = await prisma.competeMatch.findUnique({
      where: { id },
    });

    if (!match) {
      return NextResponse.json({ error: 'Match not found' }, { status: 404 });
    }

    const isPlayer1 = match.player1Id === session.id;
    const isPlayer2 = match.player2Id === session.id;

    if (!isPlayer1 && !isPlayer2 && match.status !== 'WAITING') {
      return NextResponse.json({ error: 'Access denied to this match' }, { status: 403 });
    }

    const questions: CompeteQuestionItem[] = JSON.parse(match.questionsJson || '[]');

    // If match is still in progress, sanitize correctOption and explanation to prevent inspect-element cheating!
    const isFinished = match.status === 'COMPLETED';
    const sanitizedQuestions = questions.map((q) => ({
      id: q.id,
      difficulty: q.difficulty,
      goal: q.goal,
      prof: q.prof,
      subject: q.subject,
      topic: q.topic,
      questionText: q.questionText,
      imageUrl: q.imageUrl,
      options: q.options,
      correctOption: isFinished ? q.correctOption : undefined,
      explanation: isFinished ? q.explanation : undefined,
    }));

    const myName = isPlayer1 ? match.player1Name : match.player2Name;
    const opponentName = isPlayer1 ? match.player2Name : match.player1Name;
    const opponentAvatar = isPlayer1 ? match.player2Avatar : match.player1Avatar;

    return NextResponse.json({
      match: {
        id: match.id,
        code: match.code,
        goal: match.goal,
        profs: match.profs,
        status: match.status,
        isFriendChallenge: match.isFriendChallenge,
        isPlayer1,
        myName,
        opponentName: opponentName || 'Waiting for Opponent...',
        opponentAvatar: opponentAvatar || '⏳',
        isOpponentReady: Boolean(match.player2Name),
        questions: sanitizedQuestions,
        expiresAt: match.expiresAt,
        winnerResult: match.winnerResult,
        player1Score: match.player1Score,
        player2Score: match.player2Score,
      },
    });
  } catch (error: unknown) {
    console.error('Fetch compete match error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch match' },
      { status: 500 }
    );
  }
}
