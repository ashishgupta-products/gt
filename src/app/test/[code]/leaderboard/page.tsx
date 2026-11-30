'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import {
  Trophy,
  Medal,
  Clock,
  CheckCircle2,
  Users,
  Award,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  attemptId: string;
  studentId: string;
  studentName: string;
  score: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  timeTakenSeconds: number;
  percentile: number;
  accuracy: number;
  submitTime: string;
}

interface LeaderboardData {
  test: {
    id: string;
    title: string;
    code: string;
    durationMinutes: number;
    positiveMark: number;
    creator: { name: string };
  };
  stats: {
    totalAttempts: number;
    averageScore: number;
    highestScore: number;
    questionCount: number;
  };
  leaderboard: LeaderboardEntry[];
}

export default function LeaderboardPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const resolvedParams = use(params);
  const code = resolvedParams.code.toUpperCase();

  const [data, setData] = useState<LeaderboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        const res = await fetch(`/api/tests/${code}/leaderboard`);
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error('Failed to load leaderboard:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, [code]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mb-3" />
          <p className="text-sm text-zinc-400">Loading live rankings...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-md mx-auto py-20 text-center px-4">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
          Leaderboard not available
        </h2>
        <Link
          href="/dashboard"
          className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:underline"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const { test, stats, leaderboard } = data;
  const topThree = leaderboard.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
      {/* Back button */}
      <div className="mb-6">
        <Link
          href={`/test/${code}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Test</span>
        </Link>
      </div>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
          CODE: {test.code}
        </span>
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white mt-3 tracking-tight">
          {test.title} — Leaderboard
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Live cohort rankings based on total score, accuracy ratio, and completion speed.
        </p>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 mt-6 shadow-sm">
          <div>
            <span className="text-[11px] text-zinc-400 block font-semibold">Total Candidates</span>
            <span className="text-lg font-bold text-zinc-900 dark:text-white">
              {stats.totalAttempts}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-zinc-400 block font-semibold">Highest Score</span>
            <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
              {stats.highestScore}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-zinc-400 block font-semibold">Cohort Average</span>
            <span className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
              {stats.averageScore}
            </span>
          </div>
        </div>
      </div>

      {/* Podium for Top 3 (if at least 1 candidate) */}
      {topThree.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {/* Rank 2 (Silver) */}
          {topThree[1] ? (
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col items-center text-center order-2 sm:order-1 sm:mt-6">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold text-xl flex items-center justify-center mb-2 shadow-inner">
                🥈
              </div>
              <span className="text-xs font-bold text-slate-500 uppercase">Rank #2</span>
              <h3 className="font-extrabold text-zinc-900 dark:text-white text-base mt-1">
                {topThree[1].studentName}
              </h3>
              <span className="text-2xl font-black text-slate-700 dark:text-slate-300 mt-2">
                {topThree[1].score} pts
              </span>
              <span className="text-[11px] text-zinc-400 mt-1">
                {Math.floor(topThree[1].timeTakenSeconds / 60)}m {topThree[1].timeTakenSeconds % 60}s
              </span>
            </div>
          ) : (
            <div className="hidden sm:block order-1" />
          )}

          {/* Rank 1 (Gold) */}
          {topThree[0] && (
            <div className="p-6 rounded-2xl bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/20 dark:to-zinc-900 border-2 border-amber-300 dark:border-amber-700/60 shadow-lg shadow-amber-500/10 flex flex-col items-center text-center order-1 sm:order-2">
              <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-600 font-bold text-2xl flex items-center justify-center mb-2 shadow-md">
                👑
              </div>
              <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider">
                Winner • Rank #1
              </span>
              <h3 className="font-black text-zinc-900 dark:text-white text-lg mt-1">
                {topThree[0].studentName}
              </h3>
              <span className="text-3xl font-black text-amber-600 dark:text-amber-400 mt-2">
                {topThree[0].score} pts
              </span>
              <span className="text-[11px] text-zinc-400 mt-1">
                {Math.floor(topThree[0].timeTakenSeconds / 60)}m {topThree[0].timeTakenSeconds % 60}s
              </span>
            </div>
          )}

          {/* Rank 3 (Bronze) */}
          {topThree[2] ? (
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col items-center text-center order-3 sm:mt-10">
              <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 font-bold text-xl flex items-center justify-center mb-2 shadow-inner">
                🥉
              </div>
              <span className="text-xs font-bold text-amber-700 uppercase">Rank #3</span>
              <h3 className="font-extrabold text-zinc-900 dark:text-white text-base mt-1">
                {topThree[2].studentName}
              </h3>
              <span className="text-2xl font-black text-amber-800 dark:text-amber-300 mt-2">
                {topThree[2].score} pts
              </span>
              <span className="text-[11px] text-zinc-400 mt-1">
                {Math.floor(topThree[2].timeTakenSeconds / 60)}m {topThree[2].timeTakenSeconds % 60}s
              </span>
            </div>
          ) : (
            <div className="hidden sm:block order-3" />
          )}
        </div>
      )}

      {/* Full Ranking Table */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white">All Candidates</h3>
          <span className="text-xs text-zinc-400">{leaderboard.length} Ranked Attempts</span>
        </div>

        {leaderboard.length === 0 ? (
          <div className="p-12 text-center text-zinc-400 text-xs">
            No students have completed this test yet. Be the first to attempt!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 font-semibold uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4 text-center">Score</th>
                  <th className="py-3 px-4 text-center">Accuracy</th>
                  <th className="py-3 px-4 text-center">Correct / Total</th>
                  <th className="py-3 px-4 text-center">Time Taken</th>
                  <th className="py-3 px-4 text-right">Percentile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {leaderboard.map((item) => (
                  <tr
                    key={item.attemptId}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-bold">
                      {item.rank === 1 ? (
                        <span className="text-amber-500 font-black">🥇 1</span>
                      ) : item.rank === 2 ? (
                        <span className="text-slate-400 font-black">🥈 2</span>
                      ) : item.rank === 3 ? (
                        <span className="text-amber-700 font-black">🥉 3</span>
                      ) : (
                        <span className="text-zinc-500">#{item.rank}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-zinc-900 dark:text-white">
                      {item.studentName}
                    </td>
                    <td className="py-3.5 px-4 text-center font-extrabold text-indigo-600 dark:text-indigo-400 text-sm">
                      {item.score}
                    </td>
                    <td className="py-3.5 px-4 text-center text-zinc-600 dark:text-zinc-300">
                      {item.accuracy}%
                    </td>
                    <td className="py-3.5 px-4 text-center text-zinc-600 dark:text-zinc-300">
                      <span className="text-emerald-600 font-semibold">{item.correctCount}</span> /{' '}
                      {stats.questionCount}
                    </td>
                    <td className="py-3.5 px-4 text-center text-zinc-500">
                      {Math.floor(item.timeTakenSeconds / 60)}m {item.timeTakenSeconds % 60}s
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {item.percentile}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

