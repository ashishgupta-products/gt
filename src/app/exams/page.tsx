'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ALL_EXAMS,
  EXAM_CATEGORIES,
  getExamMockSeries,
  getExamPYQs,
} from '@/lib/examsData';
import {
  Search,
  ArrowRight,
  Sparkles,
  Swords,
  GraduationCap,
  ChevronRight,
  ShieldCheck,
  FileText,
  BookOpen,
  Flame,
  Users,
  FileUp,
} from 'lucide-react';

export default function ExamsDirectoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: ALL_EXAMS.length };
    for (const exam of ALL_EXAMS) {
      counts[exam.category] = (counts[exam.category] || 0) + 1;
    }
    return counts;
  }, []);

  const popularExams = useMemo(
    () => ALL_EXAMS.filter((e) => e.isPopular).slice(0, 8),
    []
  );

  const filteredExams = useMemo(() => {
    return ALL_EXAMS.filter((exam) => {
      const matchesCategory =
        selectedCategory === 'ALL' || exam.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        exam.name.toLowerCase().includes(q) ||
        exam.shortName.toLowerCase().includes(q) ||
        exam.categoryLabel.toLowerCase().includes(q) ||
        exam.conductingBody.toLowerCase().includes(q) ||
        exam.tagline.toLowerCase().includes(q) ||
        exam.highYieldSubjects.some((s) => s.name.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="flex-1 flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-full py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-sm">
            <GraduationCap className="w-3.5 h-3.5" />
            Explore All Exams • Mock Tests, PYQs & Live Rankings
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
            Find Your Exam.{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Master the Pattern.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Explore dedicated hubs across SSC, Banking, Railways, Medical, Engineering, Teaching, Civil Services, and Defence. View official patterns, attempt mock series & previous year papers, or upload your own paper.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white dark:bg-zinc-900 p-4 sm:p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search exams, test series, conducting bodies or subjects (e.g. SSC CGL, IBPS PO, RRB NTPC, NEET-PG, CTET, JEE)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          {/* Popular Quick-Jump Pills */}
          {popularExams.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1 mr-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                Popular:
              </span>
              {popularExams.map((pop) => (
                <Link
                  key={pop.slug}
                  href={`/${pop.slug}`}
                  className="px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600 dark:hover:text-indigo-300 border border-zinc-200 dark:border-zinc-700 font-semibold transition-colors"
                >
                  {pop.icon} {pop.shortName}
                </Link>
              ))}
            </div>
          )}

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-zinc-100 dark:border-zinc-800 pb-1 scrollbar-none">
            {EXAM_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Overview Cards (when viewing ALL without active search) */}
        {selectedCategory === 'ALL' && !searchQuery.trim() && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Browse by Exam Sector
              </h2>
              <span className="text-xs text-zinc-400">{EXAM_CATEGORIES.length - 1} Active Streams</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {EXAM_CATEGORIES.filter((c) => c.id !== 'ALL').map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className="text-left p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-700 hover:shadow-sm transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300">
                      {categoryCounts[cat.id] || 0}
                    </span>
                  </div>
                  <div className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {cat.label}
                  </div>
                  <div className="text-[11px] text-zinc-500 line-clamp-1 mt-0.5">
                    {cat.tagline}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results Counter */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 px-1">
          <span>
            Showing <strong>{filteredExams.length}</strong> exam portals
            {selectedCategory !== 'ALL' && (
              <>
                {' '}
                in{' '}
                <strong>
                  {EXAM_CATEGORIES.find((c) => c.id === selectedCategory)?.label}
                </strong>
              </>
            )}
          </span>
          {(selectedCategory !== 'ALL' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Exams Grid */}
        {filteredExams.length === 0 ? (
          <div className="py-16 text-center rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-8 space-y-3">
            <GraduationCap className="w-10 h-10 text-zinc-400 mx-auto" />
            <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">
              No matching exam portals found
            </h3>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Try another keyword or upload any custom PDF/DOCX question paper directly in Creator Studio.
            </p>
            <div className="pt-2">
              <Link
                href="/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition-colors"
              >
                <FileUp className="w-3.5 h-3.5" />
                Upload Custom Paper
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExams.map((exam) => {
              const mockTotal = exam.mockCount ?? getExamMockSeries(exam).length * 25;
              const pyqTotal = exam.pyqCount ?? getExamPYQs(exam).length * 8;
              return (
                <div
                  key={exam.slug}
                  className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-700 transition-all shadow-sm hover:shadow-md flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Header Top */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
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
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                          {exam.name}
                        </h3>
                        <p className="text-xs text-zinc-500 line-clamp-1">{exam.conductingBody}</p>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {exam.tagline}
                    </p>

                    {/* Testbook-style Mock / PYQ / Aspirants Proof Strip */}
                    <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/40 px-3 py-2 rounded-xl border border-zinc-100 dark:border-zinc-800">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                        {mockTotal}+ Mocks
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-emerald-500" />
                        {pyqTotal}+ PYQs
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-amber-500" />
                        {exam.aspirantsCount ? exam.aspirantsCount.replace(' Aspirants', '') : 'Active'}
                      </span>
                    </div>

                    {/* Specs Chips */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px]">
                      <div className="p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                        <span className="text-zinc-400 block text-[10px] font-semibold uppercase">Marking</span>
                        <strong className="text-emerald-600 dark:text-emerald-400 line-clamp-1">
                          {exam.specs.markingScheme}
                        </strong>
                      </div>
                      <div className="p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                        <span className="text-zinc-400 block text-[10px] font-semibold uppercase">Duration</span>
                        <strong className="text-zinc-800 dark:text-zinc-200 line-clamp-1">
                          {exam.specs.durationText}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="p-4 bg-zinc-50/70 dark:bg-zinc-800/30 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                    <Link
                      href={`/${exam.slug}`}
                      className="flex-1 py-2 px-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                    >
                      <span>Explore Hub</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href={`/create?exam=${exam.slug}`}
                      className="py-2 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs transition-colors flex items-center gap-1"
                      title={`Upload or Host ${exam.shortName} Mock`}
                    >
                      <FileUp className="w-3.5 h-3.5" />
                      <span>Host</span>
                    </Link>

                    {exam.competeGoal && (
                      <Link
                        href="/compete"
                        className="py-2 px-3 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold text-xs hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors flex items-center gap-1"
                        title="Play 1v1 Compete Battle for this Exam"
                      >
                        <Swords className="w-3.5 h-3.5" />
                        <span>1v1</span>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Feature Highlights Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-purple-950 text-white shadow-xl border border-indigo-800">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-indigo-200 border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              Custom Exam Support
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              Hosting a College, Coaching, or State Exam Not Listed Here?
            </h2>
            <p className="text-sm text-indigo-200/80 leading-relaxed">
              GrandTest adapts to any exam format. Simply upload your PDF or DOCX question sheet in Creator Studio. Our multi-engine parser extracts all questions, detects diagram images, and computes real-time All-India leaderboards.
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
