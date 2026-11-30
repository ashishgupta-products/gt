'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ALL_EXAMS,
  EXAM_CATEGORIES,
  ExamItem,
} from '@/lib/examsData';
import {
  Search,
  BookOpen,
  ArrowRight,
  Sparkles,
  Swords,
  Timer,
  CheckCircle2,
  Trophy,
  Filter,
  GraduationCap,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export default function ExamsDirectoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredExams = useMemo(() => {
    return ALL_EXAMS.filter((exam) => {
      const matchesCategory =
        selectedCategory === 'ALL' || exam.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        exam.name.toLowerCase().includes(q) ||
        exam.shortName.toLowerCase().includes(q) ||
        exam.conductingBody.toLowerCase().includes(q) ||
        exam.tagline.toLowerCase().includes(q) ||
        exam.highYieldSubjects.some((s) => s.name.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="flex-1 flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-sm">
            <GraduationCap className="w-3.5 h-3.5" />
            GrandTest Exam Portals 2026
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
            Find Your Exam.{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Master the Pattern.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Choose from premier national medical, engineering, civil services, and aptitude assessments. Practice authentic Grand Mocks, challenge peers in 1v1 Compete battles, or upload your coaching question sheets.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white dark:bg-zinc-900 p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by exam name, syllabus or conducting body (e.g. NEET-PG, AIIMS, JEE, UPSC, FMGE)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {EXAM_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-zinc-500 px-1">
          <span>
            Showing <strong>{filteredExams.length}</strong> exam portals
          </span>
          <span>Click any exam to view syllabus, marking scheme & mock arenas</span>
        </div>

        {/* Exams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExams.map((exam) => (
            <div
              key={exam.slug}
              className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-700 transition-all shadow-sm hover:shadow-md flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Header Top */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    {exam.categoryLabel}
                  </span>
                  <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    {exam.badge}
                  </span>
                </div>

                {/* Exam Title & Icon */}
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                    {exam.icon}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {exam.name}
                    </h3>
                    <p className="text-xs text-zinc-500 line-clamp-1">{exam.conductingBody}</p>
                  </div>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {exam.tagline}
                </p>

                {/* Specs Chips */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px]">
                  <div className="p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                    <span className="text-zinc-400 block text-[10px] font-semibold uppercase">Marking</span>
                    <strong className="text-emerald-600 dark:text-emerald-400">{exam.specs.markingScheme}</strong>
                  </div>
                  <div className="p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                    <span className="text-zinc-400 block text-[10px] font-semibold uppercase">Duration</span>
                    <strong className="text-zinc-800 dark:text-zinc-200">{exam.specs.durationText}</strong>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-zinc-50/70 dark:bg-zinc-800/30 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                <Link
                  href={`/exams/${exam.slug}`}
                  className="flex-1 py-2 px-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                >
                  <span>Explore Hub</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>

                {exam.competeGoal && (
                  <Link
                    href={`/compete`}
                    className="py-2 px-3 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold text-xs hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors flex items-center gap-1"
                    title="Play 1v1 Compete Battle for this Exam"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    <span>1v1</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Highlights Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-purple-950 text-white shadow-xl border border-indigo-800">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-indigo-200 border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              Custom Exam Support
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              Hosting a College or University Exam Not Listed Here?
            </h2>
            <p className="text-sm text-indigo-200/80 leading-relaxed">
              GrandTest adapts to any exam format. Simply upload your PDF or DOCX question sheet in the Creator Studio. Our multi-engine parser extracts all questions, detects diagram images, and computes real-time leaderboards.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/create"
                className="px-5 py-2.5 rounded-xl bg-white text-indigo-950 font-bold text-xs hover:bg-zinc-100 transition-colors shadow-sm flex items-center gap-2"
              >
                <span>Upload Question Paper Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/compete"
                className="px-5 py-2.5 rounded-xl border border-indigo-500/60 hover:bg-white/10 text-white font-bold text-xs transition-colors flex items-center gap-2"
              >
                <Swords className="w-3.5 h-3.5" />
                <span>Play Compete Battle</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
