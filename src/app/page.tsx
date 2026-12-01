'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  Sparkles,
  FileUp,
  BrainCircuit,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Users,
  Clock,
  ShieldCheck,
  PlayCircle,
  FileText,
  Swords,
  GraduationCap,
  ChevronRight,
} from 'lucide-react';
import { ALL_EXAMS } from '@/lib/examsData';

export default function HomePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [testCode, setTestCode] = useState('');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (testCode.trim()) {
      router.push(`/test/${testCode.trim().toUpperCase()}`);
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 border-b border-zinc-200 dark:border-zinc-800 bg-radial from-indigo-50/50 via-zinc-50 to-white dark:from-indigo-950/20 dark:via-zinc-950 dark:to-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Next-Gen Assessment & Ranking System
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white max-w-4xl mx-auto leading-[1.15]">
            Test yourself{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              before exam.
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Upload raw MCQ test papers in <strong>PDF</strong> or <strong>DOCX</strong> format. Let Gemini AI parse questions, auto-determine answer keys, and conduct live timed assessments with dynamic leaderboard rankings.
          </p>

          {/* Quick Join / Action Form */}
          <div className="mt-10 max-w-md mx-auto">
            <form onSubmit={handleJoin} className="flex flex-col sm:flex-row gap-2 shadow-xl shadow-indigo-500/10 rounded-2xl p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <input
                type="text"
                placeholder="Enter 6-Digit Test Code (e.g. GT4821)"
                value={testCode}
                onChange={(e) => setTestCode(e.target.value)}
                className="flex-1 px-4 py-3 text-sm font-mono uppercase tracking-wider rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
              <button
                type="submit"
                disabled={!testCode.trim()}
                className="px-6 py-3 font-semibold text-sm rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/30 flex items-center justify-center gap-2 disabled:opacity-40 transition-all cursor-pointer"
              >
                Join Test
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
              Have an exam code from your instructor? Enter it above to begin immediately.
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {user?.role === 'CREATOR' ? (
              <Link
                href="/create"
                className="px-6 py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold text-sm hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg"
              >
                <FileUp className="w-4 h-4" />
                Upload New MCQ Paper
              </Link>
            ) : (
              <Link
                href={user ? '/dashboard' : '/auth?mode=register'}
                className="px-6 py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold text-sm hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg"
              >
                <FileUp className="w-4 h-4" />
                Host Tests as Educator
              </Link>
            )}

            <Link
              href="/compete"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-sm shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-105"
            >
              <Swords className="w-4 h-4" />
              <span>Compete 1v1 Battle</span>
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            </Link>

            <Link
              href="/browse"
              className="px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-2"
            >
              <PlayCircle className="w-4 h-4" />
              Browse Public Tests
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Exam Portals Strip */}
      <section className="py-8 bg-zinc-100/70 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                Dedicated Exam Portals & Pattern Simulators
              </h2>
            </div>
            <Link
              href="/exams"
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>Explore All {ALL_EXAMS.length} Exams</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            {ALL_EXAMS.map((ex) => (
              <Link
                key={ex.slug}
                href={`/${ex.slug}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 hover:border-indigo-500 text-zinc-800 dark:text-zinc-200 text-xs font-semibold shrink-0 shadow-xs hover:scale-105 transition-all"
              >
                <span className="text-base">{ex.icon}</span>
                <span>{ex.shortName}</span>
                <span className="text-[10px] text-zinc-400 font-mono">({ex.specs.markingScheme})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section className="py-20 bg-zinc-50/50 dark:bg-zinc-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
              How GrandTest Works
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              From unformatted documents to evaluated, ranked student cohorts in under 2 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm relative">
              <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center justify-center mb-4">
                01
              </div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                <FileUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Upload File</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Drop your PDF or Word (.docx) exam paper. GrandTest automatically parses questions, options, and formatting.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm relative">
              <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400 font-bold text-xs flex items-center justify-center mb-4">
                02
              </div>
              <div className="w-12 h-12 rounded-xl bg-violet-50 dark:bg-violet-950/50 flex items-center justify-center text-violet-600 dark:text-violet-400 mb-4">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">AI or Manual Key</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Let Gemini AI reason and select correct answers with detailed explanations, or set and edit answers yourself.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm relative">
              <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center justify-center mb-4">
                03
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Students Attempt</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Distribute a simple 6-character code. Students take a synchronized, timed test with auto-save & question palettes.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm relative">
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center mb-4">
                04
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Instant Ranking</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Automated negative marking, percentile calculations, speed tie-breaking, and interactive cohort leaderboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-20 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 dark:text-white">Zero Re-typing Required</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  Stop manually typing out dozens of MCQs. Upload your school, university, or coaching question sheet directly.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400 shrink-0">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 dark:text-white">Gemini 2.5 AI Reasoning</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  Stuck on the answer key? The AI solver evaluates tricky stems, identifies correct options, and supplies student explanations.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 dark:text-white">Exam Integrity & Security</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  Answers and solutions remain encrypted on the server until student test submission is recorded.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
