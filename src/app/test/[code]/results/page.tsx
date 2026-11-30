'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import confetti from 'canvas-confetti';
import {
  Trophy,
  CheckCircle,
  XCircle,
  Clock,
  Award,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Check,
  X,
  MinusCircle,
  LayoutDashboard,
  Share2,
} from 'lucide-react';

interface AttemptResult {
  id: string;
  score: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  timeTakenSeconds: number;
  submitTime: string;
  test: {
    id: string;
    title: string;
    code: string;
    positiveMark: number;
    negativeMark: number;
    creator: { name: string };
    questions: {
      id: string;
      orderIndex: number;
      questionText: string;
      imageUrl?: string | null;
      subject?: string | null;
      topic?: string | null;
      correctOption: string;
      explanation: string | null;
      options: { id: string; key: string; text: string }[];
    }[];
  };
  answers: {
    questionId: string;
    selectedKey: string | null;
    isCorrect: boolean | null;
  }[];
  student: {
    name: string;
  };
}

export default function TestResultsPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const resolvedParams = use(params);
  const code = resolvedParams.code.toUpperCase();
  const searchParams = useSearchParams();
  const attemptId = searchParams.get('attemptId');

  const [attempt, setAttempt] = useState<AttemptResult | null>(null);
  const [rank, setRank] = useState<number | null>(null);
  const [percentile, setPercentile] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'CORRECT' | 'INCORRECT' | 'UNATTEMPTED'>('ALL');

  useEffect(() => {
    async function fetchResult() {
      if (!attemptId) return;
      try {
        const res = await fetch(`/api/attempts/${attemptId}`);
        if (res.ok) {
          const data = await res.json();
          setAttempt(data.attempt);
          setRank(data.rank);
          setPercentile(data.percentile);

          // Confetti celebration if score > 0
          if (data.attempt.score > 0) {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
            });
          }
        }
      } catch (err) {
        console.error('Failed to load result:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchResult();
  }, [attemptId]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mb-3" />
          <p className="text-sm text-zinc-400">Loading your score & ranking...</p>
        </div>
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="max-w-md mx-auto py-20 text-center px-4">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Result not found</h2>
        <Link
          href="/dashboard"
          className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:underline"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const answerMap = new Map(attempt.answers.map((a) => [a.questionId, a]));
  const questions = attempt.test.questions;

  const filteredQuestions = questions.filter((q) => {
    const studentAns = answerMap.get(q.id);
    if (filter === 'CORRECT') return studentAns?.isCorrect === true;
    if (filter === 'INCORRECT') return studentAns?.isCorrect === false;
    if (filter === 'UNATTEMPTED') return !studentAns?.selectedKey;
    return true;
  });

  const totalQuestions = questions.length;
  const accuracy =
    attempt.correctCount + attempt.incorrectCount > 0
      ? Math.round((attempt.correctCount / (attempt.correctCount + attempt.incorrectCount)) * 100)
      : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
      {/* Top Banner / Score Card */}
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-zinc-950 text-white rounded-3xl p-8 shadow-xl shadow-indigo-900/10 mb-8 border border-indigo-800/40 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
              Official Assessment Scorecard
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-2 text-white">
              {attempt.test.title}
            </h1>
            <p className="text-xs text-indigo-200 mt-1">
              Candidate: <strong>{attempt.student.name}</strong> • Completed in{' '}
              {Math.floor(attempt.timeTakenSeconds / 60)}m {attempt.timeTakenSeconds % 60}s
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href={`/test/${code}/leaderboard`}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold backdrop-blur-xs border border-white/15 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Full Leaderboard</span>
            </Link>
          </div>
        </div>

        {/* Big Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-indigo-800/50">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[11px] font-semibold text-indigo-300 block">Total Score</span>
            <span className="text-3xl sm:text-4xl font-black text-white">{attempt.score}</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[11px] font-semibold text-indigo-300 block">Rank</span>
            <span className="text-3xl sm:text-4xl font-black text-amber-400">
              {rank ? `#${rank}` : '—'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[11px] font-semibold text-indigo-300 block">Percentile</span>
            <span className="text-3xl sm:text-4xl font-black text-emerald-400">
              {percentile ? `${percentile}%` : '100%'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[11px] font-semibold text-indigo-300 block">Accuracy</span>
            <span className="text-3xl sm:text-4xl font-black text-indigo-200">
              {accuracy}%
            </span>
          </div>
        </div>

        {/* Detailed counts */}
        <div className="flex flex-wrap items-center gap-6 mt-6 text-xs text-indigo-200">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>{attempt.correctCount} Correct (+{attempt.correctCount * attempt.test.positiveMark})</span>
          </span>
          <span className="flex items-center gap-1.5">
            <XCircle className="w-4 h-4 text-red-400" />
            <span>{attempt.incorrectCount} Incorrect (-{attempt.incorrectCount * attempt.test.negativeMark})</span>
          </span>
          <span className="flex items-center gap-1.5">
            <MinusCircle className="w-4 h-4 text-zinc-400" />
            <span>{attempt.unattemptedCount} Unattempted</span>
          </span>
        </div>
      </div>

      {/* Solutions & Analysis Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
            Question-by-Question Solutions & Explanations
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Compare your selections with the official key and read explanations.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs">
          {(['ALL', 'CORRECT', 'INCORRECT', 'UNATTEMPTED'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setFilter(mode)}
              className={`px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${filter === mode
                ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Questions Breakdown List */}
      <div className="space-y-6">
        {filteredQuestions.map((q) => {
          const studentAns = answerMap.get(q.id);
          const isCorrect = studentAns?.isCorrect === true;
          const isUnattempted = !studentAns?.selectedKey;

          return (
            <div
              key={q.id}
              className={`p-6 rounded-2xl border transition-all ${isCorrect
                ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/10'
                : isUnattempted
                  ? 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                  : 'border-red-200 dark:border-red-900/50 bg-red-50/20 dark:bg-red-950/10'
                }`}
            >
              {/* Question header */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-zinc-800 dark:bg-zinc-700 text-white font-bold text-xs flex items-center justify-center">
                    {q.orderIndex}
                  </span>
                  {isCorrect ? (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Correct (+{attempt.test.positiveMark})
                    </span>
                  ) : isUnattempted ? (
                    <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1">
                      <MinusCircle className="w-3.5 h-3.5" /> Unattempted (0)
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-red-500 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Incorrect (-{attempt.test.negativeMark})
                    </span>
                  )}
                </div>

                <span className="text-xs text-zinc-500">
                  Your Answer:{' '}
                  <strong className="font-mono">{studentAns?.selectedKey || 'None'}</strong> •
                  Correct: <strong className="font-mono text-emerald-600">{q.correctOption}</strong>
                </span>
              </div>

              {/* Statement & Metadata */}
              {(q.subject || q.topic) && (
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  {q.subject && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                      {q.subject}
                    </span>
                  )}
                  {q.topic && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                      {q.topic}
                    </span>
                  )}
                </div>
              )}

              <h3 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-white mb-3">
                {q.questionText}
              </h3>

              {/* Diagram / Image if present */}
              {q.imageUrl && (
                <div className="mb-4 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 text-center">
                  <img
                    src={q.imageUrl}
                    alt={`Question ${q.orderIndex} Diagram`}
                    className="max-h-64 max-w-full mx-auto object-contain rounded-lg hover:scale-105 transition-transform cursor-pointer"
                    onClick={() => window.open(q.imageUrl!, '_blank')}
                    title="Click to view full image in new tab"
                  />
                </div>
              )}

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                {q.options.map((opt) => {
                  const isThisCorrect = q.correctOption === opt.key;
                  const isThisSelected = studentAns?.selectedKey === opt.key;

                  let border = 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60';
                  if (isThisCorrect) {
                    border = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-semibold';
                  } else if (isThisSelected && !isThisCorrect) {
                    border = 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-100 line-through';
                  }

                  return (
                    <div
                      key={opt.id}
                      className={`p-3 rounded-xl border flex items-center justify-between text-xs ${border}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold font-mono">{opt.key}.</span>
                        <span>{opt.text}</span>
                      </div>
                      {isThisCorrect && (
                        <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">
                          Correct
                        </span>
                      )}
                      {isThisSelected && !isThisCorrect && (
                        <span className="text-[10px] uppercase font-bold text-red-500">
                          Your Choice
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Explanation Box */}
              {q.explanation && (
                <div className="p-3.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60 text-xs text-zinc-700 dark:text-zinc-300">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 block mb-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Explanation
                  </span>
                  <p className="leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Back button */}
      <div className="mt-10 text-center">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-opacity"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Back to My Dashboard</span>
        </Link>
      </div>
    </div>
  );
}

