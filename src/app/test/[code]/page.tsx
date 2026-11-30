'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  Clock,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Send,
  Sparkles,
  Trophy,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

interface Question {
  id: string;
  orderIndex: number;
  questionText: string;
  imageUrl?: string | null;
  subject?: string | null;
  topic?: string | null;
  options: { id: string; key: string; text: string }[];
}

interface TestData {
  id: string;
  title: string;
  description: string | null;
  code: string;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  questions: Question[];
}

interface AttemptData {
  id: string;
  testId: string;
  startTime: string;
  isSubmitted: boolean;
  score: number;
  answers: { questionId: string; selectedKey: string | null }[];
}

export default function TestLobbyAndArena({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const resolvedParams = use(params);
  const code = resolvedParams.code.toUpperCase();

  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [test, setTest] = useState<TestData | null>(null);
  const [attempt, setAttempt] = useState<AttemptData | null>(null);
  const [isTestStarted, setIsTestStarted] = useState(false);

  // In-Test State
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [secondsRemaining, setSecondsRemaining] = useState<number>(1800);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Initialize and load test details
  useEffect(() => {
    if (!authLoading && !user) {
      router.push(`/auth?mode=login&next=/test/${code}`);
      return;
    }

    if (user) {
      loadTest();
    }
  }, [user, authLoading, code]);

  const loadTest = async () => {
    try {
      setLoading(true);
      setError(null);

      // Start or resume attempt via API
      const res = await fetch('/api/attempts/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to start test');
      }

      setTest(data.test);
      setAttempt(data.attempt);

      // If already submitted, redirect straight to results
      if (data.attempt.isSubmitted) {
        router.push(`/test/${code}/results?attemptId=${data.attempt.id}`);
        return;
      }

      // Populate existing answers
      const initialAnswers: Record<string, string> = {};
      data.attempt.answers.forEach((ans: any) => {
        if (ans.selectedKey) {
          initialAnswers[ans.questionId] = ans.selectedKey;
        }
      });
      setSelectedAnswers(initialAnswers);

      // Calculate elapsed time from attempt startTime
      const elapsed = Math.floor(
        (new Date().getTime() - new Date(data.attempt.startTime).getTime()) / 1000
      );
      const totalSeconds = (data.test.durationMinutes || 30) * 60;
      const remaining = Math.max(0, totalSeconds - elapsed);
      setSecondsRemaining(remaining);

      // If test was already running, resume immediately
      if (data.attempt.answers.length > 0 || elapsed > 10) {
        setIsTestStarted(true);
      }
    } catch (err: any) {
      setError(err.message || 'Error loading test');
    } finally {
      setLoading(false);
    }
  };

  // Timer countdown hook
  useEffect(() => {
    if (!isTestStarted || secondsRemaining <= 0) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isTestStarted, secondsRemaining]);

  const handleStartExam = () => {
    setIsTestStarted(true);
  };

  const handleSelectOption = async (questionId: string, optKey: string) => {
    const updated = { ...selectedAnswers, [questionId]: optKey };
    setSelectedAnswers(updated);

    // Auto-save to server
    if (attempt) {
      try {
        await fetch(`/api/attempts/${attempt.id}/save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ questionId, selectedKey: optKey }),
        });
      } catch (err) {
        console.warn('Auto-save failed:', err);
      }
    }
  };

  const handleClearOption = async (questionId: string) => {
    const copy = { ...selectedAnswers };
    delete copy[questionId];
    setSelectedAnswers(copy);

    if (attempt) {
      try {
        await fetch(`/api/attempts/${attempt.id}/save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ questionId, selectedKey: null }),
        });
      } catch (err) {
        console.warn('Auto-save failed:', err);
      }
    }
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const handleAutoSubmit = () => {
    if (!submitting) {
      handleSubmitExam();
    }
  };

  const handleSubmitExam = async () => {
    if (!attempt) return;
    setSubmitting(true);

    try {
      const res = await fetch(`/api/attempts/${attempt.id}/submit`, {
        method: 'POST',
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit test');
      }

      router.push(`/test/${code}/results?attemptId=${attempt.id}`);
    } catch (err: any) {
      setError(err.message || 'Submission error');
      setSubmitting(false);
    }
  };

  // Time formatter: mm:ss or hh:mm:ss
  const formatTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (authLoading || loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mb-3" />
          <p className="text-sm text-zinc-400">Loading test arena...</p>
        </div>
      </div>
    );
  }

  if (error || !test) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Unable to Join Test</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">{error || 'Test not found'}</p>
        <Link
          href="/dashboard"
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const currentQ = test.questions[currentIdx];
  const answeredCount = Object.keys(selectedAnswers).length;
  const totalCount = test.questions.length;

  // LOBBY VIEW (Before test starts)
  if (!isTestStarted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 flex-1 flex flex-col justify-center">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-xl shadow-indigo-500/5">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              CODE: {test.code}
            </span>
            <span className="text-xs text-zinc-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {test.durationMinutes} Minutes
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mb-2">
            {test.title}
          </h1>

          {test.description && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
              {test.description}
            </p>
          )}

          {/* Test Parameters */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 mb-6 text-center">
            <div>
              <span className="text-[11px] text-zinc-400 block font-semibold">Questions</span>
              <span className="text-lg font-bold text-zinc-900 dark:text-white">{totalCount}</span>
            </div>
            <div>
              <span className="text-[11px] text-zinc-400 block font-semibold">Positive Mark</span>
              <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                +{test.positiveMark}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-zinc-400 block font-semibold">Negative Mark</span>
              <span className="text-lg font-bold text-red-500">
                {test.negativeMark > 0 ? `-${test.negativeMark}` : '0'}
              </span>
            </div>
          </div>

          {/* Instructions */}
          <div className="space-y-2 mb-8 text-xs text-zinc-500 dark:text-zinc-400">
            <h4 className="font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider text-[11px]">
              Examination Instructions:
            </h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Each question has 1 correct option.</li>
              <li>Your answers auto-save immediately on selection.</li>
              <li>You can navigate between questions freely using the question palette.</li>
              <li>The exam will auto-submit when the countdown reaches 00:00.</li>
            </ul>
          </div>

          <button
            onClick={handleStartExam}
            className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>I am Ready — Start Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ACTIVE TEST ARENA
  return (
    <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
      {/* Top Test Header & Timer */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-zinc-900 dark:text-white line-clamp-1">
            {test.title}
          </h2>
          <div className="flex items-center gap-2 text-xs text-zinc-500 mt-0.5">
            <span>
              Question {currentIdx + 1} of {totalCount}
            </span>
            <span>•</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
              {answeredCount} Answered
            </span>
          </div>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono font-bold text-sm border shadow-xs ${secondsRemaining < 60
              ? 'bg-red-50 text-red-600 border-red-300 animate-pulse'
              : secondsRemaining < 300
                ? 'bg-amber-50 text-amber-600 border-amber-300'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700'
              }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTime(secondsRemaining)}</span>
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Finish Test</span>
          </button>
        </div>
      </div>

      {/* Main Arena Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Question & Options Area (Left 3 cols) */}
        <div className="lg:col-span-3 flex flex-col justify-between bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
          <div>
            {/* Question Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center">
                  {currentIdx + 1}
                </span>
                <span className="text-xs text-zinc-400">Multiple Choice Question</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${flaggedQuestions[currentQ.id]
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300'
                    : 'border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:border-zinc-400'
                    }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{flaggedQuestions[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}</span>
                </button>

                {selectedAnswers[currentQ.id] && (
                  <button
                    onClick={() => handleClearOption(currentQ.id)}
                    className="text-xs text-zinc-400 hover:text-red-500 underline transition-colors cursor-pointer"
                  >
                    Clear choice
                  </button>
                )}
              </div>
            </div>

            {/* Question Text & Metadata */}
            {(currentQ.subject || currentQ.topic) && (
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {currentQ.subject && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                    {currentQ.subject}
                  </span>
                )}
                {currentQ.topic && (
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                    {currentQ.topic}
                  </span>
                )}
              </div>
            )}

            <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white leading-relaxed mb-4">
              {currentQ.questionText}
            </h3>

            {/* Attached Diagram / Clinical Image */}
            {currentQ.imageUrl && (
              <div className="mb-6 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 text-center shadow-sm">
                <img
                  src={currentQ.imageUrl}
                  alt={`Question ${currentQ.orderIndex} Diagram`}
                  className="max-h-80 max-w-full mx-auto object-contain rounded-xl hover:scale-[1.02] transition-transform cursor-pointer"
                  onClick={() => window.open(currentQ.imageUrl!, '_blank')}
                  title="Click to view full image in new tab"
                />
                <span className="text-[11px] text-zinc-400 mt-1 block">
                  🔍 Click diagram to open in high-resolution new tab
                </span>
              </div>
            )}

            {/* Options List */}
            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = selectedAnswers[currentQ.id] === opt.key;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(currentQ.id, opt.key)}
                    className={`w-full text-left p-4 rounded-xl border flex items-center gap-3.5 transition-all cursor-pointer ${isSelected
                      ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-950 dark:text-indigo-100 ring-2 ring-indigo-500/30'
                      : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200'
                      }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${isSelected
                        ? 'bg-indigo-600 text-white'
                        : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                        }`}
                    >
                      {opt.key}
                    </span>
                    <span className="text-sm font-medium leading-relaxed">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Navigation Buttons */}
          <div className="flex items-center justify-between pt-8 border-t border-zinc-100 dark:border-zinc-800 mt-8">
            <button
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentIdx < totalCount - 1 ? (
              <button
                onClick={() => setCurrentIdx((prev) => Math.min(totalCount - 1, prev + 1))}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setShowSubmitModal(true)}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <span>Review & Submit</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Question Palette (Right 1 col) */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm flex flex-col">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4">
            Question Palette
          </h4>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 text-[11px] text-zinc-500 mb-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-emerald-500 shrink-0" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-purple-500 shrink-0" />
              <span>Marked</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-zinc-200 dark:bg-zinc-700 shrink-0" />
              <span>Unanswered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md border-2 border-indigo-600 shrink-0" />
              <span>Current</span>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-5 gap-2 max-h-96 overflow-y-auto pr-1">
            {test.questions.map((q, idx) => {
              const isAnswered = Boolean(selectedAnswers[q.id]);
              const isFlagged = Boolean(flaggedQuestions[q.id]);
              const isCurrent = idx === currentIdx;

              let bg = 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300';
              if (isFlagged) {
                bg = 'bg-purple-600 text-white';
              } else if (isAnswered) {
                bg = 'bg-emerald-600 text-white';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg font-bold text-xs flex items-center justify-center transition-all cursor-pointer ${bg} ${isCurrent ? 'ring-2 ring-indigo-500 ring-offset-2' : ''
                    }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">
              Ready to submit test?
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
              Please review your completion status before finalizing your submission. Once submitted, your answers cannot be changed.
            </p>

            <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 mb-6 text-center text-xs">
              <div>
                <span className="text-zinc-400 block text-[10px]">Answered</span>
                <span className="text-emerald-600 font-bold text-base">{answeredCount}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px]">Unanswered</span>
                <span className="text-red-500 font-bold text-base">
                  {totalCount - answeredCount}
                </span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px]">Marked</span>
                <span className="text-purple-600 font-bold text-base">
                  {Object.values(flaggedQuestions).filter(Boolean).length}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                Keep Testing
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitExam}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/30 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <span className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent" />
                    <span>Evaluating...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Submission</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

