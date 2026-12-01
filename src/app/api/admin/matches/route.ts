import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const matches = await prisma.competeMatch.findMany({
      take: 50,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        code: true,
        goal: true,
        profs: true,
        status: true,
        isFriendChallenge: true,
        player1Name: true,
        player1Score: true,
        player1TimeSec: true,
        player2Name: true,
        player2Score: true,
        player2TimeSec: true,
        isPlayer2Bot: true,
        winnerResult: true,
        createdAt: true,
        completedAt: true,
      },
    });

    return NextResponse.json({ matches });
  } catch (error: unknown) {
    console.error('Admin list matches error:', error);
    return NextResponse.json({ error: 'Failed to fetch Compete matches' }, { status: 500 });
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
      return NextResponse.json({ error: 'Match id is required' }, { status: 400 });
    }

    await prisma.competeMatch.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Admin delete match error:', error);
    return NextResponse.json({ error: 'Failed to delete match' }, { status: 500 });
  }
}
