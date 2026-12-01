'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  ALL_EXAMS,
  EXAM_CATEGORIES,
  getExamMockSeries,
  getExamPYQs,
} from '@/lib/examsData';
import { CategoryIcon, ExamEmblem } from '@/components/ExamEmblem';
import {
  Search,
  ArrowRight,
  Swords,
  GraduationCap,
  ChevronRight,
  ShieldCheck,
  FileText,
  BookOpen,
  Users,
  FileUp,
} from 'lucide-react';

export default function ExamsDirectoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(36);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && EXAM_CATEGORIES.some((c) => c.id === cat)) {
      setSelectedCategory(cat);
    }
  }, []);

  useEffect(() => {
    setVisibleCount(36);
  }, [selectedCategory, searchQuery]);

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
    <div className="flex-1 flex flex-col bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 min-h-full py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-zinc-800 pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {ALL_EXAMS.length} Exam Portals Across {EXAM_CATEGORIES.length - 1} Categories
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Explore All Exams
            </h1>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Review official exam patterns, marking rules, previous year papers, and mock series — or upload your own paper using any exam preset.
            </p>
          </div>
          <Link
            href="/create"
            className="px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs hover:opacity-90 transition-opacity inline-flex items-center gap-1.5 shrink-0"
          >
            <FileUp className="w-4 h-4" />
            <span>Upload Custom Paper</span>
          </Link>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white dark:bg-zinc-900 p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search exams, test series, conducting bodies or subjects (e.g. SSC CGL, IBPS PO, NEET-PG, UP Police)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
            />
          </div>

          {popularExams.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                Popular:
              </span>
              {popularExams.map((pop) => (
                <Link
                  key={pop.slug}
                  href={`/${pop.slug}`}
                  className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-zinc-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-700 dark:hover:text-blue-300 border border-slate-200 dark:border-zinc-700 font-semibold transition-colors"
                >
                  {pop.shortName}
                </Link>
              ))}
            </div>
          )}

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100 dark:border-zinc-800 pb-1 scrollbar-none">
            {EXAM_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  <CategoryIcon category={cat.id} className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200 dark:bg-zinc-700 text-slate-600 dark:text-zinc-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Overview Cards */}
        {selectedCategory === 'ALL' && !searchQuery.trim() && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Browse by Exam Category
              </h2>
              <span className="text-xs text-slate-400">{EXAM_CATEGORIES.length - 1} Categories</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {EXAM_CATEGORIES.filter((c) => c.id !== 'ALL').map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className="text-left p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-blue-500 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <CategoryIcon category={cat.id} className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300">
                      {categoryCounts[cat.id] || 0}
                    </span>
                  </div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                    {cat.label}
                  </div>
                  <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {cat.tagline}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results Counter */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 px-0.5">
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
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Exams Grid */}
        {filteredExams.length === 0 ? (
          <div className="py-16 text-center rounded-xl border border-dashed border-slate-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-8 space-y-3">
            <GraduationCap className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-800 dark:text-zinc-200">
              No matching exam portals found
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try another keyword or upload any custom PDF/DOCX question paper in Creator Studio.
            </p>
            <div className="pt-2">
              <Link
                href="/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-colors"
              >
                <FileUp className="w-3.5 h-3.5" />
                Upload Custom Paper
              </Link>
            </div>
          </div>
        ) : (
          <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredExams.slice(0, visibleCount).map((exam) => {
              const mockTotal = exam.mockCount ?? getExamMockSeries(exam).length * 25;
              const pyqTotal = exam.pyqCount ?? getExamPYQs(exam).length * 8;
              return (
                <div
                  key={exam.slug}
                  className="rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-blue-500 transition-colors flex flex-col justify-between overflow-hidden group"
                >
                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700">
                        {exam.categoryLabel}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {exam.badge}
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <ExamEmblem shortName={exam.shortName} category={exam.category} size="md" />
                      <div className="min-w-0">
                        <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors truncate">
                          {exam.name}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-1">{exam.conductingBody}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {exam.tagline}
                    </p>

                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-zinc-400 bg-slate-50 dark:bg-zinc-800/40 px-3 py-2 rounded-lg border border-slate-100 dark:border-zinc-800">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                        {mockTotal}+ Mocks
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-emerald-600" />
                        {pyqTotal}+ PYQs
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        {exam.aspirantsCount ? exam.aspirantsCount.replace(' Aspirants', '') : 'Active'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-zinc-800 text-[11px]">
                      <div className="p-2 rounded-lg bg-slate-50 dark:bg-zinc-800/50">
                        <span className="text-slate-400 block text-[10px] font-semibold uppercase">Marking</span>
                        <strong className="text-emerald-700 dark:text-emerald-400 line-clamp-1 font-mono">
                          {exam.specs.markingScheme}
                        </strong>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-50 dark:bg-zinc-800/50">
                        <span className="text-slate-400 block text-[10px] font-semibold uppercase">Duration</span>
                        <strong className="text-slate-800 dark:text-zinc-200 line-clamp-1">
                          {exam.specs.durationText}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-slate-50/70 dark:bg-zinc-800/30 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                    <Link
                      href={`/${exam.slug}`}
                      className="flex-1 py-2 px-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                    >
                      <span>Open Portal</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href={`/create?exam=${exam.slug}`}
                      className="py-2 px-3 rounded-lg border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-semibold text-xs transition-colors flex items-center gap-1"
                      title={`Upload or Host ${exam.shortName} Mock`}
                    >
                      <FileUp className="w-3.5 h-3.5" />
                      <span>Host</span>
                    </Link>

                    {exam.competeGoal && (
                      <Link
                        href="/compete"
                        className="py-2 px-2.5 rounded-lg border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold text-xs hover:bg-amber-100 transition-colors flex items-center gap-1"
                        title="Play 1v1 Compete Battle"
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
          {filteredExams.length > visibleCount && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 36)}
                className="px-6 py-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-700 hover:border-blue-500 text-xs font-semibold text-slate-800 dark:text-zinc-200 transition-colors cursor-pointer"
              >
                Show More Exams ({filteredExams.length - visibleCount} remaining)
              </button>
            </div>
          )}
          </>
        )}

        {/* Bottom Custom Upload Callout */}
        <div className="p-6 sm:p-8 rounded-xl bg-slate-900 dark:bg-zinc-900 text-white border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Running a college, coaching batch, or custom mock test?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Upload any PDF or DOCX question sheet in Creator Studio to generate a 6-character join code, timed CBT exam, and live cohort leaderboard.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/create"
              className="px-4 py-2.5 rounded-lg bg-white text-slate-900 font-semibold text-xs hover:bg-slate-100 transition-colors flex items-center gap-2"
            >
              <span>Upload Question Paper</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/compete"
              className="px-4 py-2.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-white font-semibold text-xs transition-colors flex items-center gap-2"
            >
              <Swords className="w-3.5 h-3.5" />
              <span>1v1 Practice</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
