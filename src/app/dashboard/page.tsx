'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  PlusCircle,
  FileText,
  Clock,
  Users,
  Trophy,
  Copy,
  Check,
  Eye,
  Trash2,
  Share2,
  ExternalLink,
  GraduationCap,
  Sparkles,
  BookOpen,
} from 'lucide-react';

interface CreatorTest {
  id: string;
  title: string;
  description: string | null;
  code: string;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  status: 'DRAFT' | 'PUBLISHED';
  createdAt: string;
  _count: { questions: number; attempts: number };
}

interface StudentAttempt {
  id: string;
  startTime: string;
  submitTime: string | null;
  isSubmitted: boolean;
  score: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  timeTakenSeconds: number;
  test: {
    id: string;
    title: string;
    code: string;
    durationMinutes: number;
    creator: { name: string };
    _count: { questions: number };
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [creatorTests, setCreatorTests] = useState<CreatorTest[]>([]);
  const [studentAttempts, setStudentAttempts] = useState<StudentAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth?mode=login');
      return;
    }

    if (user) {
      fetchDashboardData();
    }
  }, [user, authLoading]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/tests');
      if (res.ok) {
        const data = await res.json();
        if (user?.role === 'CREATOR' || user?.role === 'ADMIN') {
          setCreatorTests(data.tests || []);
        } else {
          setStudentAttempts(data.attempts || []);
        }
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const togglePublish = async (testId: string) => {
    try {
      const res = await fetch(`/api/tests/${testId}/publish`, { method: 'POST' });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Failed to toggle publish:', err);
    }
  };

  const deleteTest = async (testId: string) => {
    if (!confirm('Are you sure you want to delete this test? All questions and student attempts will be removed.')) return;
    try {
      const res = await fetch(`/api/tests/${testId}`, { method: 'DELETE' });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Failed to delete test:', err);
    }
  };

  const copyTestCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  if (authLoading || loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mb-3" />
          <p className="text-sm text-zinc-400">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              Welcome, {user?.name}
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {user?.role === 'ADMIN' ? 'Admin' : user?.role === 'CREATOR' ? 'Educator' : 'Student'}
            </span>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            {user?.role === 'CREATOR' || user?.role === 'ADMIN'
              ? 'Manage your tests, view student submissions, and launch new assessments.'
              : 'Review your past exam attempts, scores, and global rankings.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {user?.role === 'ADMIN' && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold text-sm shadow-sm hover:opacity-90 transition-all"
            >
              Open Admin Console
            </Link>
          )}
          {(user?.role === 'CREATOR' || user?.role === 'ADMIN') && (
            <Link
              href="/create"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Upload New Test Paper
            </Link>
          )}
        </div>
      </div>

      {/* CREATOR VIEW */}
      {(user?.role === 'CREATOR' || user?.role === 'ADMIN') && (
        <div className="space-y-8">
          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                Total Tests Created
              </span>
              <span className="text-3xl font-black text-zinc-900 dark:text-white">
                {creatorTests.length}
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                Total Student Attempts
              </span>
              <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
                {creatorTests.reduce((acc, t) => acc + t._count.attempts, 0)}
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                Published & Active
              </span>
              <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                {creatorTests.filter((t) => t.status === 'PUBLISHED').length}
              </span>
            </div>
          </div>

          {/* Test List */}
          <div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Your Tests ({creatorTests.length})
            </h2>

            {creatorTests.length === 0 ? (
              <div className="py-16 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 bg-white dark:bg-zinc-900">
                <FileText className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
                  No tests uploaded yet
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mt-1 mb-6">
                  Upload a PDF or DOCX file with MCQs to get started. Our AI can automatically extract questions and solve answers for you.
                </p>
                <Link
                  href="/create"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  <PlusCircle className="w-4 h-4" />
                  Upload Test Paper
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {creatorTests.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Status + Code */}
                      <div className="flex items-center justify-between mb-3">
                        <button
                          onClick={() => copyTestCode(t.code)}
                          title="Click to copy test code"
                          className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 flex items-center gap-1.5 hover:border-indigo-500 transition-colors cursor-pointer"
                        >
                          <span>{t.code}</span>
                          {copiedCode === t.code ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3 text-zinc-400" />
                          )}
                        </button>

                        <button
                          onClick={() => togglePublish(t.id)}
                          className={`text-xs px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${t.status === 'PUBLISHED'
                            ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                            : 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                            }`}
                        >
                          {t.status === 'PUBLISHED' ? 'Published' : 'Draft'}
                        </button>
                      </div>

                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white line-clamp-2 mb-1">
                        {t.title}
                      </h3>
                      {t.description && (
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-3">
                          {t.description}
                        </p>
                      )}

                      <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-100 dark:border-zinc-800 my-4 text-center">
                        <div>
                          <span className="text-[11px] text-zinc-400 block">Questions</span>
                          <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                            {t._count.questions}
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] text-zinc-400 block">Duration</span>
                          <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                            {t.durationMinutes}m
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] text-zinc-400 block">Submissions</span>
                          <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                            {t._count.attempts}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-2">
                      <Link
                        href={`/test/${t.code}/leaderboard`}
                        className="flex-1 py-2 px-3 text-center rounded-xl bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Trophy className="w-3.5 h-3.5" />
                        Leaderboard
                      </Link>

                      <Link
                        href={`/test/${t.code}`}
                        title="Preview / Attempt Test"
                        className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>

                      <button
                        onClick={() => deleteTest(t.id)}
                        title="Delete Test"
                        className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 text-zinc-500 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* STUDENT VIEW */}
      {user?.role === 'STUDENT' && (
        <div className="space-y-8">
          {/* Quick Join Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow-lg shadow-indigo-600/20">
            <h2 className="text-xl font-black mb-1">Ready to take a new test?</h2>
            <p className="text-sm text-indigo-100 mb-4 max-w-xl">
              Enter the 6-character access code provided by your instructor or browse public community assessments.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/browse"
                className="px-5 py-2.5 rounded-xl bg-white text-indigo-900 font-bold text-xs hover:bg-indigo-50 transition-colors shadow-sm"
              >
                Browse Public Tests
              </Link>
            </div>
          </div>

          {/* Past Attempts Table */}
          <div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Your Exam History ({studentAttempts.length})
            </h2>

            {studentAttempts.length === 0 ? (
              <div className="py-16 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 bg-white dark:bg-zinc-900">
                <GraduationCap className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
                  No exam attempts yet
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mt-1 mb-6">
                  Join a test with an access code or check out available tests in the public catalog.
                </p>
                <Link
                  href="/browse"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  Explore Tests
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {studentAttempts.map((attempt) => (
                  <div
                    key={attempt.id}
                    className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                          {attempt.test.code}
                        </span>
                        <span className="text-xs text-zinc-400">
                          {new Date(attempt.startTime).toLocaleDateString()}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white line-clamp-2 mb-2">
                        {attempt.test.title}
                      </h3>

                      {attempt.isSubmitted ? (
                        <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-100 dark:border-zinc-800 my-4 text-center">
                          <div>
                            <span className="text-[11px] text-zinc-400 block">Score</span>
                            <span className="text-base font-black text-indigo-600 dark:text-indigo-400">
                              {attempt.score}
                            </span>
                          </div>
                          <div>
                            <span className="text-[11px] text-zinc-400 block">Correct</span>
                            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                              {attempt.correctCount} / {attempt.test._count.questions}
                            </span>
                          </div>
                          <div>
                            <span className="text-[11px] text-zinc-400 block">Time</span>
                            <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                              {Math.floor(attempt.timeTakenSeconds / 60)}m {attempt.timeTakenSeconds % 60}s
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="p-3 my-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-700 dark:text-amber-300">
                          In progress — not submitted yet.
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {attempt.isSubmitted ? (
                        <>
                          <Link
                            href={`/test/${attempt.test.code}/results?attemptId=${attempt.id}`}
                            className="flex-1 py-2 px-3 text-center rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm transition-colors"
                          >
                            Review Scorecard
                          </Link>
                          <Link
                            href={`/test/${attempt.test.code}/leaderboard`}
                            className="py-2 px-3 text-center rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold text-xs transition-colors"
                          >
                            Leaderboard
                          </Link>
                        </>
                      ) : (
                        <Link
                          href={`/test/${attempt.test.code}`}
                          className="w-full py-2 px-3 text-center rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors"
                        >
                          Resume Test
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

