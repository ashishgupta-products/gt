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
    const roleFilter = searchParams.get('role') || 'ALL';
    const query = (searchParams.get('q') || '').trim().toLowerCase();

    const users = await prisma.user.findMany({
      where: roleFilter !== 'ALL' ? { role: roleFilter } : undefined,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isPremium: true,
        competeWins: true,
        competeLosses: true,
        competeDraws: true,
        competePoints: true,
        createdAt: true,
        _count: {
          select: {
            testsCreated: true,
            attempts: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const filtered = query
      ? users.filter(
          (u) =>
            u.name.toLowerCase().includes(query) ||
            u.email.toLowerCase().includes(query)
        )
      : users;

    return NextResponse.json({ users: filtered });
  } catch (error: unknown) {
    console.error('Admin list users error:', error);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { userId, role, isPremium, resetCompetePoints } = await req.json();
    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    if (userId === admin.id && role && role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Cannot remove ADMIN role from your own active account' },
        { status: 400 }
      );
    }

    const data: Record<string, unknown> = {};
    if (role && ['ADMIN', 'CREATOR', 'STUDENT'].includes(role)) {
      data.role = role;
    }
    if (typeof isPremium === 'boolean') {
      data.isPremium = isPremium;
    }
    if (resetCompetePoints === true) {
      data.competePoints = 0;
      data.competeWins = 0;
      data.competeLosses = 0;
      data.competeDraws = 0;
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isPremium: true,
        competeWins: true,
        competeLosses: true,
        competeDraws: true,
        competePoints: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ success: true, user: updated });
  } catch (error: unknown) {
    console.error('Admin update user error:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('id');
    if (!userId) {
      return NextResponse.json({ error: 'User id query param is required' }, { status: 400 });
    }

    if (userId === admin.id) {
      return NextResponse.json({ error: 'Cannot delete your own admin account' }, { status: 400 });
    }

    await prisma.user.delete({ where: { id: userId } });
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Admin delete user error:', error);
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}
