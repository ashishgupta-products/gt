'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ALL_EXAMS } from '@/lib/examsData';
import { ExamEmblem } from '@/components/ExamEmblem';
import {
  FileUp,
  Trophy,
  ArrowRight,
  ShieldCheck,
  PlayCircle,
  FileText,
  Swords,
  ChevronRight,
  Clock,
  CheckCircle2,
} from 'lucide-react';

const FEATURED_HOME_EXAMS = [
  ALL_EXAMS.find((e) => e.slug === 'neet-pg'),
  ALL_EXAMS.find((e) => e.slug === 'ssc-cgl'),
  ALL_EXAMS.find((e) => e.slug === 'ibps-po'),
  ALL_EXAMS.find((e) => e.slug === 'up-police-constable'),
  ALL_EXAMS.find((e) => e.slug === 'upsc-cse'),
  ALL_EXAMS.find((e) => e.slug === 'jee-main'),
].filter((e): e is NonNullable<typeof e> => Boolean(e));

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
      {/* Split Hero Section */}
      <section className="bg-white dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline + Actions */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {ALL_EXAMS.length} Exam Portals • Past Papers • Live Ranking
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Test yourself before exam.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              Attempt pattern-accurate mock tests and previous year papers, challenge peers in timed 1v1 quizzes, or upload any PDF/DOCX question sheet to run ranked cohort exams.
            </p>

            {/* Quick Join Code Bar */}
            <form
              onSubmit={handleJoin}
              className="max-w-md flex items-center gap-2 p-1.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
            >
              <input
                type="text"
                placeholder="Enter test code (e.g. GT4821)"
                value={testCode}
                onChange={(e) => setTestCode(e.target.value)}
                className="flex-1 px-3.5 py-2.5 text-sm font-mono uppercase tracking-wider bg-transparent text-slate-900 dark:text-white placeholder:normal-case placeholder:font-sans placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!testCode.trim()}
                className="px-4 py-2.5 font-semibold text-sm rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5 disabled:opacity-40 transition-colors cursor-pointer shrink-0"
              >
                <span>Join Test</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/exams"
                className="px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <span>Explore Exams</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              <Link
                href="/compete"
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors flex items-center gap-2"
              >
                <Swords className="w-4 h-4 text-amber-600" />
                <span>Compete 1v1</span>
              </Link>

              <Link
                href={user?.role === 'CREATOR' || user?.role === 'ADMIN' ? '/create' : '/browse'}
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors flex items-center gap-2"
              >
                {user?.role === 'CREATOR' || user?.role === 'ADMIN' ? (
                  <>
                    <FileUp className="w-4 h-4 text-blue-600" />
                    <span>Upload Question Paper</span>
                  </>
                ) : (
                  <>
                    <PlayCircle className="w-4 h-4 text-blue-600" />
                    <span>Browse Test Series</span>
                  </>
                )}
              </Link>
            </div>
          </div>

          {/* Right Column: Structured Exam Directory Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900 p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Popular Exam Simulators
                </span>
                <Link
                  href="/exams"
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5"
                >
                  <span>All {ALL_EXAMS.length}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-2">
                {FEATURED_HOME_EXAMS.map((exam) => (
                  <Link
                    key={exam.slug}
                    href={`/${exam.slug}`}
                    className="group flex items-center justify-between gap-3 p-3 rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 hover:border-blue-500 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ExamEmblem shortName={exam.shortName} category={exam.category} size="md" />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 truncate">
                          {exam.shortName}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {exam.specs.totalQuestions} • {exam.specs.durationText}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="hidden sm:inline-block text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-200/80 dark:border-emerald-800">
                        +{exam.specs.positiveMark} / −{exam.specs.negativeMark}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scrollable Exam Portals Strip */}
      <section className="py-5 bg-slate-50 dark:bg-zinc-900/50 border-b border-slate-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3 overflow-x-auto scrollbar-none">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0 pr-2 border-r border-slate-200 dark:border-zinc-700">
            All Portals
          </span>
          {ALL_EXAMS.slice(0, 18).map((ex) => (
            <Link
              key={ex.slug}
              href={`/${ex.slug}`}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-blue-500 text-slate-700 dark:text-zinc-200 text-xs font-semibold shrink-0 transition-colors"
            >
              <ExamEmblem shortName={ex.shortName} category={ex.category} size="sm" />
              <span>{ex.shortName}</span>
            </Link>
          ))}
          <Link
            href="/exams"
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
          >
            +{ALL_EXAMS.length - 18} more →
          </Link>
        </div>
      </section>

      {/* Platform Capabilities — Grounded 3-Column Layout */}
      <section className="py-16 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Built for serious exam preparation and testing
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-zinc-400">
              Everything students, educators, and coaching institutes need to convert raw papers into live timed exams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/80 dark:border-blue-800 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Upload PDF or Word Sheets
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                Import standard or coaching-formatted 200-question papers directly from PDF or DOCX, complete with diagram paste support and automatic answer key checks.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-800 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Realistic CBT & Marking Rules
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                Simulate authentic exam timers, question palettes, mark-for-review flags, and exact negative marking rules (+4/−1, +2/−0.50, or +1/−0.33).
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200/80 dark:border-amber-800 flex items-center justify-center">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Cohort Rankings & 1v1 Drills
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                Get immediate percentile scores, speed tie-breakers, and solutions after every submission — or challenge a friend to a 5-question 1v1 quiz.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-6">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Answer keys stay server-side until submission
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                Auto-saved student responses
              </span>
            </div>
            <Link href="/create" className="font-semibold text-blue-600 hover:underline flex items-center gap-1">
              <span>Open Creator Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
