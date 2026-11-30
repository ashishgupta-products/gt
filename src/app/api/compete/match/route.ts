import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { getISTDateString, PEER_BOTS, generateOpponentAnswers, CompeteQuestionItem } from '@/lib/compete';

function generateShortCode(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let res = 'CMP';
  for (let i = 0; i < 3; i++) {
    res += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return res;
}

/**
 * Helper to select 5 questions: 1 Easy, 3 Medium, 1 Hard
 */
async function pickFiveCompeteQuestions(goal: string, profs: string[]): Promise<CompeteQuestionItem[]> {
  // Query questions matching the goal or fallback to ALL
  const allForGoal = await prisma.competeQuestion.findMany({
    where: {
      OR: [
        { goal: goal },
        { goal: 'ALL' },
        { goal: 'MEDICAL_PG' } // universal fallback
      ],
    },
  });

  const easyPool = allForGoal.filter((q) => q.difficulty === 'EASY');
  const medPool = allForGoal.filter((q) => q.difficulty === 'MEDIUM');
  const hardPool = allForGoal.filter((q) => q.difficulty === 'HARD');

  const shuffle = <T>(arr: T[]): T[] => [...arr].sort(() => 0.5 - Math.random());

  const selected: any[] = [];

  // 1 Easy
  if (easyPool.length > 0) {
    selected.push(shuffle(easyPool)[0]);
  }

  // 3 Medium
  const shuffledMed = shuffle(medPool);
  selected.push(...shuffledMed.slice(0, 3));

  // 1 Hard
  if (hardPool.length > 0) {
    selected.push(shuffle(hardPool)[0]);
  }

  // If fewer than 5, backfill from remaining pool
  if (selected.length < 5) {
    const remaining = shuffle(allForGoal.filter((q) => !selected.some((s) => s.id === q.id)));
    selected.push(...remaining.slice(0, 5 - selected.length));
  }

  return selected.slice(0, 5).map((q) => ({
    id: q.id,
    difficulty: q.difficulty as any,
    goal: q.goal,
    prof: q.prof,
    subject: q.subject || 'General Medicine',
    topic: q.topic || undefined,
    questionText: q.questionText,
    imageUrl: q.imageUrl,
    options: typeof q.options === 'string' ? JSON.parse(q.options) : q.options,
    correctOption: q.correctOption,
    explanation: q.explanation || '',
  }));
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Please sign in to play Compete' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { id: session.id } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { action = 'FIND_MATCH', goal = 'MEDICAL_PG', profs = ['ALL'], challengeCode } = await req.json();

    const todayIST = getISTDateString();

    // Check Daily Games Limit (Free: 3 games/day, Premium: Unlimited)
    const tracker = await prisma.dailyGameTracker.findUnique({
      where: {
        userId_dateString: {
          userId: user.id,
          dateString: todayIST,
        },
      },
    });

    const gamesPlayedToday = tracker ? tracker.gamesCount : 0;
    if (!user.isPremium && gamesPlayedToday >= 3 && action !== 'JOIN_CHALLENGE') {
      return NextResponse.json(
        {
          error: 'DAILY_LIMIT_REACHED',
          message: 'Free users get 3 games a day (resets at midnight IST). Upgrade to Premium for unlimited matches!',
          gamesCount: gamesPlayedToday,
          limit: 3,
        },
        { status: 403 }
      );
    }

    // --- Action 1: JOIN FRIEND CHALLENGE ---
    if (action === 'JOIN_CHALLENGE') {
      if (!challengeCode) {
        return NextResponse.json({ error: 'Challenge code is required' }, { status: 400 });
      }

      const match = await prisma.competeMatch.findUnique({
        where: { code: challengeCode.toUpperCase().trim() },
      });

      if (!match) {
        return NextResponse.json({ error: 'Challenge link expired or invalid' }, { status: 404 });
      }

      if (match.status !== 'WAITING') {
        return NextResponse.json({ error: 'This challenge has already been started or completed.' }, { status: 400 });
      }

      if (match.expiresAt && new Date() > match.expiresAt) {
        await prisma.competeMatch.update({
          where: { id: match.id },
          data: { status: 'EXPIRED' },
        });
        return NextResponse.json({ error: 'This challenge link expired (links expire after 5 minutes).' }, { status: 400 });
      }

      if (match.player1Id === user.id) {
        return NextResponse.json({ error: 'You cannot play against yourself in a friend challenge.' }, { status: 400 });
      }

      // Join match as player 2
      const updatedMatch = await prisma.competeMatch.update({
        where: { id: match.id },
        data: {
          player2Id: user.id,
          player2Name: user.name,
          player2Avatar: '🩺',
          status: 'IN_PROGRESS',
          startedAt: new Date(),
        },
      });

      // Increment daily game count for player 2
      await prisma.dailyGameTracker.upsert({
        where: { userId_dateString: { userId: user.id, dateString: todayIST } },
        create: { userId: user.id, dateString: todayIST, gamesCount: 1 },
        update: { gamesCount: { increment: 1 } },
      });

      return NextResponse.json({
        success: true,
        matchId: updatedMatch.id,
        code: updatedMatch.code,
        status: updatedMatch.status,
      });
    }

    // --- Action 2: CREATE FRIEND CHALLENGE ---
    if (action === 'CREATE_CHALLENGE') {
      const questions = await pickFiveCompeteQuestions(goal, profs);
      let code = generateShortCode();

      // ensure unique code
      while (await prisma.competeMatch.findUnique({ where: { code } })) {
        code = generateShortCode();
      }

      const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry

      const match = await prisma.competeMatch.create({
        data: {
          code,
          goal,
          profs: Array.isArray(profs) ? profs.join(', ') : profs,
          status: 'WAITING',
          isFriendChallenge: true,
          player1Id: user.id,
          player1Name: user.name,
          player1Avatar: '🧑‍⚕️',
          questionsJson: JSON.stringify(questions),
          expiresAt,
        },
      });

      // Increment daily game count for player 1
      await prisma.dailyGameTracker.upsert({
        where: { userId_dateString: { userId: user.id, dateString: todayIST } },
        create: { userId: user.id, dateString: todayIST, gamesCount: 1 },
        update: { gamesCount: { increment: 1 } },
      });

      return NextResponse.json({
        success: true,
        matchId: match.id,
        code: match.code,
        expiresAt,
        challengeUrl: `/compete?challenge=${match.code}`,
      });
    }

    // --- Action 3: FIND MY MATCH (Matchmaking with 10s wait / Bot fallback) ---
    // Check for another student waiting in a non-friend match
    const fifteenSecAgo = new Date(Date.now() - 20 * 1000);
    const waitingMatch = await prisma.competeMatch.findFirst({
      where: {
        status: 'WAITING',
        isFriendChallenge: false,
        player1Id: { not: user.id },
        createdAt: { gte: fifteenSecAgo },
      },
    });

    if (waitingMatch) {
      const updatedMatch = await prisma.competeMatch.update({
        where: { id: waitingMatch.id },
        data: {
          player2Id: user.id,
          player2Name: user.name,
          player2Avatar: '🩺',
          status: 'IN_PROGRESS',
          startedAt: new Date(),
        },
      });

      // Increment daily game count for user
      await prisma.dailyGameTracker.upsert({
        where: { userId_dateString: { userId: user.id, dateString: todayIST } },
        create: { userId: user.id, dateString: todayIST, gamesCount: 1 },
        update: { gamesCount: { increment: 1 } },
      });

      return NextResponse.json({
        success: true,
        matchId: updatedMatch.id,
        code: updatedMatch.code,
        status: updatedMatch.status,
      });
    }

    // If no waiting student, immediately create match with an active Peer Bot opponent
    const questions = await pickFiveCompeteQuestions(goal, profs);
    let code = generateShortCode();
    while (await prisma.competeMatch.findUnique({ where: { code } })) {
      code = generateShortCode();
    }

    // Pick a realistic bot opponent from PEER_BOTS
    const randomBot = PEER_BOTS[Math.floor(Math.random() * PEER_BOTS.length)];
    const botAnswers = generateOpponentAnswers(questions);

    const match = await prisma.competeMatch.create({
      data: {
        code,
        goal,
        profs: Array.isArray(profs) ? profs.join(', ') : profs,
        status: 'IN_PROGRESS',
        isFriendChallenge: false,
        player1Id: user.id,
        player1Name: user.name,
        player1Avatar: '🧑‍⚕️',
        player2Id: null,
        player2Name: randomBot.name,
        player2Avatar: randomBot.avatar,
        isPlayer2Bot: true,
        player2Answers: JSON.stringify(botAnswers),
        questionsJson: JSON.stringify(questions),
        startedAt: new Date(),
      },
    });

    // Increment daily game count
    await prisma.dailyGameTracker.upsert({
      where: { userId_dateString: { userId: user.id, dateString: todayIST } },
      create: { userId: user.id, dateString: todayIST, gamesCount: 1 },
      update: { gamesCount: { increment: 1 } },
    });

    return NextResponse.json({
      success: true,
      matchId: match.id,
      code: match.code,
      status: match.status,
      opponent: {
        name: randomBot.name,
        avatar: randomBot.avatar,
        goal: randomBot.goal,
        prof: randomBot.prof,
      },
    });
  } catch (error: unknown) {
    console.error('Compete match error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Matchmaking failed' },
      { status: 500 }
    );
  }
}
