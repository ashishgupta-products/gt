import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { calculateCompeteScore, CompeteQuestionItem, PlayerAnswerRecord } from '@/lib/compete';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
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

    if (!isPlayer1 && !isPlayer2) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    const { answers } = (await req.json()) as { answers: PlayerAnswerRecord[] };
    const questions: CompeteQuestionItem[] = JSON.parse(match.questionsJson || '[]');

    // Calculate current player's score and total time
    const myStats = calculateCompeteScore(match.goal, answers || [], questions);

    // Get opponent's answers (either from player 2 bot or already saved)
    let oppAnswers: PlayerAnswerRecord[] = [];
    if (match.isPlayer2Bot && match.player2Answers) {
      oppAnswers = JSON.parse(match.player2Answers);
    } else if (isPlayer1 && match.player2Answers) {
      oppAnswers = JSON.parse(match.player2Answers);
    } else if (isPlayer2 && match.player1Answers) {
      oppAnswers = JSON.parse(match.player1Answers);
    } else {
      // Fallback: If live friend opponent hasn't submitted yet, use their recorded or empty answers
      oppAnswers = [];
    }

    const oppStats = calculateCompeteScore(match.goal, oppAnswers, questions);

    // Determine Winner Result:
    // "The higher score wins; if scores are equal, the faster player wins. An unanswered question counts as the full 60 seconds. Same score and same time: a draw."
    // "If neither player answers anything: the match doesn't count as a win, loss or draw."
    let winnerResult = 'DRAW';
    let isWin = false;
    let isLoss = false;
    let isDraw = false;

    const myAnsweredCount = myStats.correctCount + myStats.wrongCount;
    const oppAnsweredCount = oppStats.correctCount + oppStats.wrongCount;

    if (myAnsweredCount === 0 && oppAnsweredCount === 0) {
      winnerResult = 'UNCONTESTED';
    } else if (myStats.score > oppStats.score) {
      winnerResult = isPlayer1 ? 'PLAYER1' : 'PLAYER2';
      isWin = true;
    } else if (oppStats.score > myStats.score) {
      winnerResult = isPlayer1 ? 'PLAYER2' : 'PLAYER1';
      isLoss = true;
    } else {
      // Tie on score -> Time tie-breaker! Player with less total time wins
      if (myStats.totalTimeSeconds < oppStats.totalTimeSeconds) {
        winnerResult = isPlayer1 ? 'PLAYER1' : 'PLAYER2';
        isWin = true;
      } else if (oppStats.totalTimeSeconds < myStats.totalTimeSeconds) {
        winnerResult = isPlayer1 ? 'PLAYER2' : 'PLAYER1';
        isLoss = true;
      } else {
        winnerResult = 'DRAW';
        isDraw = true;
      }
    }

    // Points calculation:
    // "every time a student wins a match, their score from that match is added to their points. Win 16–12 and they get 16 points. Losses and draws add no points."
    const pointsEarned = isWin ? Math.max(Math.round(myStats.score), 0) : 0;

    // Update match record
    await prisma.competeMatch.update({
      where: { id: match.id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        winnerResult,
        ...(isPlayer1
          ? {
              player1Score: myStats.score,
              player1TimeSec: myStats.totalTimeSeconds,
              player1Answers: JSON.stringify(answers),
              player2Score: oppStats.score,
              player2TimeSec: oppStats.totalTimeSeconds,
            }
          : {
              player2Score: myStats.score,
              player2TimeSec: myStats.totalTimeSeconds,
              player2Answers: JSON.stringify(answers),
              player1Score: oppStats.score,
              player1TimeSec: oppStats.totalTimeSeconds,
            }),
      },
    });

    // Update User Stats
    if (winnerResult !== 'UNCONTESTED') {
      await prisma.user.update({
        where: { id: session.id },
        data: {
          competeWins: isWin ? { increment: 1 } : undefined,
          competeLosses: isLoss ? { increment: 1 } : undefined,
          competeDraws: isDraw ? { increment: 1 } : undefined,
          competePoints: pointsEarned > 0 ? { increment: pointsEarned } : undefined,
        },
      });
    }

    return NextResponse.json({
      success: true,
      result: isWin ? 'WIN' : isLoss ? 'LOSS' : isDraw ? 'DRAW' : 'UNCONTESTED',
      pointsEarned,
      myStats: {
        score: myStats.score,
        totalTimeSeconds: myStats.totalTimeSeconds,
        correctCount: myStats.correctCount,
        wrongCount: myStats.wrongCount,
        skipCount: myStats.skipCount,
      },
      opponentStats: {
        name: isPlayer1 ? match.player2Name : match.player1Name,
        avatar: isPlayer1 ? match.player2Avatar : match.player1Avatar,
        score: oppStats.score,
        totalTimeSeconds: oppStats.totalTimeSeconds,
        correctCount: oppStats.correctCount,
        wrongCount: oppStats.wrongCount,
      },
      tieBreakerUsed: myStats.score === oppStats.score && myAnsweredCount > 0,
      solutions: questions.map((q) => {
        const myAns = answers?.find((a) => a.questionId === q.id);
        const oppAns = oppAnswers?.find((a) => a.questionId === q.id);
        return {
          id: q.id,
          difficulty: q.difficulty,
          subject: q.subject,
          topic: q.topic,
          questionText: q.questionText,
          imageUrl: q.imageUrl,
          options: q.options,
          correctOption: q.correctOption,
          explanation: q.explanation,
          mySelectedKey: myAns?.selectedKey || null,
          myTimeSeconds: myAns?.timeSeconds || 60,
          opponentSelectedKey: oppAns?.selectedKey || null,
        };
      }),
    });
  } catch (error: unknown) {
    console.error('Submit match error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to submit match' },
      { status: 500 }
    );
  }
}
