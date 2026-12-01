import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { ALL_EXAMS, EXAM_CATEGORIES } from '@/lib/examsData';

export async function GET() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const [
      totalUsers,
      adminCount,
      creatorCount,
      studentCount,
      premiumCount,
      totalTests,
      publishedTests,
      draftTests,
      archivedTests,
      totalQuestions,
      aiSolvedQuestions,
      totalAttempts,
      submittedAttempts,
      competeQuestionsCount,
      totalMatches,
      completedMatches,
      botMatches,
      recentTests,
      recentAttempts,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: 'ADMIN' } }),
      prisma.user.count({ where: { role: 'CREATOR' } }),
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.user.count({ where: { isPremium: true } }),
      prisma.test.count(),
      prisma.test.count({ where: { status: 'PUBLISHED' } }),
      prisma.test.count({ where: { status: 'DRAFT' } }),
      prisma.test.count({ where: { status: 'ARCHIVED' } }),
      prisma.question.count(),
      prisma.question.count({ where: { isAiSolved: true } }),
      prisma.attempt.count(),
      prisma.attempt.count({ where: { isSubmitted: true } }),
      prisma.competeQuestion.count(),
      prisma.competeMatch.count(),
      prisma.competeMatch.count({ where: { status: 'COMPLETED' } }),
      prisma.competeMatch.count({ where: { isPlayer2Bot: true } }),
      prisma.test.findMany({
        take: 6,
        orderBy: { createdAt: 'desc' },
        include: {
          creator: { select: { name: true, email: true } },
          _count: { select: { questions: true, attempts: true } },
        },
      }),
      prisma.attempt.findMany({
        take: 8,
        orderBy: { startTime: 'desc' },
        include: {
          student: { select: { name: true, email: true } },
          test: { select: { title: true, code: true } },
        },
      }),
    ]);

    return NextResponse.json({
      stats: {
        users: {
          total: totalUsers,
          admins: adminCount,
          creators: creatorCount,
          students: studentCount,
          premium: premiumCount,
        },
        tests: {
          total: totalTests,
          published: publishedTests,
          draft: draftTests,
          archived: archivedTests,
        },
        questions: {
          total: totalQuestions,
          aiSolved: aiSolvedQuestions,
        },
        attempts: {
          total: totalAttempts,
          submitted: submittedAttempts,
        },
        compete: {
          qbankCount: competeQuestionsCount,
          totalMatches,
          completedMatches,
          botMatches,
        },
        exams: {
          portalsCount: ALL_EXAMS.length,
          categoriesCount: EXAM_CATEGORIES.length - 1,
        },
      },
      recentTests,
      recentAttempts,
    });
  } catch (error: unknown) {
    console.error('Admin overview error:', error);
    return NextResponse.json({ error: 'Failed to load admin overview' }, { status: 500 });
  }
}
