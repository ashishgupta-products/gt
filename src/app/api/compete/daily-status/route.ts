import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { getISTDateString, getMsUntilMidnightIST } from '@/lib/compete';

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({
        gamesPlayedToday: 0,
        maxGames: 3,
        isPremium: false,
        msUntilReset: getMsUntilMidnightIST(),
        userStats: { wins: 0, losses: 0, draws: 0, points: 0 },
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: {
        id: true,
        name: true,
        role: true,
        isPremium: true,
        competeWins: true,
        competeLosses: true,
        competeDraws: true,
        competePoints: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const todayIST = getISTDateString();
    const tracker = await prisma.dailyGameTracker.findUnique({
      where: {
        userId_dateString: {
          userId: user.id,
          dateString: todayIST,
        },
      },
    });

    const gamesPlayedToday = tracker ? tracker.gamesCount : 0;

    return NextResponse.json({
      success: true,
      gamesPlayedToday,
      maxGames: user.isPremium ? null : 3,
      isPremium: user.isPremium,
      msUntilReset: getMsUntilMidnightIST(),
      userStats: {
        wins: user.competeWins,
        losses: user.competeLosses,
        draws: user.competeDraws,
        points: user.competePoints,
      },
    });
  } catch (error: unknown) {
    console.error('Fetch daily status error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch status' },
      { status: 500 }
    );
  }
}
