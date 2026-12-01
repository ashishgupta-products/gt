'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ExamItem,
  MockSeriesItem,
  PyqItem,
} from '@/lib/examsData';
import {
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  TrendingUp,
  Sparkles,
  BookOpen,
  FileText,
  Clock,
  Lock,
  Unlock,
  ArrowRight,
  Radio,
  BarChart3,
  FileUp,
  Languages,
} from 'lucide-react';

interface ExamHubTabsProps {
  exam: ExamItem;
  mockSeries: MockSeriesItem[];
  pyqs: PyqItem[];
}

type TabKey = 'OVERVIEW' | 'MOCKS' | 'PYQS' | 'SYLLABUS' | 'CUTOFFS';

export default function ExamHubTabs({
  exam,
  mockSeries,
  pyqs,
}: ExamHubTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('OVERVIEW');
  const [mockFilter, setMockFilter] = useState<'ALL' | 'FREE' | 'LIVE_RANK' | 'FULL_MOCK' | 'SECTIONAL'>('ALL');

  const filteredMocks = mockSeries.filter((m) => {
    if (mockFilter === 'ALL') return true;
    if (mockFilter === 'FREE') return m.isFree;
    return m.type === mockFilter;
  });

  const tabs: { id: TabKey; label: string; count?: number }[] = [
    { id: 'OVERVIEW', label: 'Overview & Pattern' },
    { id: 'MOCKS', label: 'Mock Tests', count: mockSeries.length },
    { id: 'PYQS', label: 'Previous Year Papers', count: pyqs.length },
    { id: 'SYLLABUS', label: 'Syllabus & Weightage', count: exam.highYieldSubjects.length },
    { id: 'CUTOFFS', label: 'Cut-Offs & FAQs' },
  ];

  return (
    <div className="space-y-8">
      {/* Sticky Sub-Navigation Tabs (Testbook style) */}
      <div className="sticky top-16 z-30 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-md py-2 -mx-2 px-2 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OVERVIEW & PATTERN */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-8">
          {/* Pattern & Marking Breakdown */}
          <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <Award className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                Official Exam Pattern & Marking Rules
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <span className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Correct Answer
                </span>
                <div className="text-2xl font-black text-emerald-800 dark:text-emerald-200">
                  +{exam.specs.positiveMark} Marks
                </div>
                <p className="text-[11px] text-emerald-700/80">Awarded for each correct response.</p>
              </div>

              <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 space-y-1">
                <span className="text-[11px] font-bold uppercase text-red-700 dark:text-red-300 flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5" /> Incorrect Answer
                </span>
                <div className="text-2xl font-black text-red-800 dark:text-red-200">
                  −{exam.specs.negativeMark} Marks
                </div>
                <p className="text-[11px] text-red-700/80">
                  {exam.specs.negativeMark === 0
                    ? 'Zero negative marking in this exam.'
                    : `${exam.specs.negativePercentage} deducted for wrong attempts.`}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 space-y-1">
                <span className="text-[11px] font-bold uppercase text-zinc-600 dark:text-zinc-400 flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Unattempted Question
                </span>
                <div className="text-2xl font-black text-zinc-800 dark:text-zinc-200">0 Marks</div>
                <p className="text-[11px] text-zinc-500">No penalty for leaving questions blank.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 space-y-1">
                <strong className="text-zinc-800 dark:text-zinc-200 block font-semibold">Question Types:</strong>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {exam.patternOverview.questionFormat}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 space-y-1">
                <strong className="text-zinc-800 dark:text-zinc-200 block font-semibold">Section Structure:</strong>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {exam.patternOverview.sections}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 space-y-1">
                <strong className="text-zinc-800 dark:text-zinc-200 block font-semibold">Qualifying Criteria:</strong>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {exam.patternOverview.passCriteria}
                </p>
              </div>
            </div>
          </div>

          {/* Strategy Tips */}
          <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 p-6 sm:p-8 rounded-3xl text-white shadow-lg border border-indigo-800 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold">Top Ranker Strategy for {exam.shortName}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {exam.strategyTips.map((tip, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/10 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-amber-950 font-black text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <p className="text-xs text-indigo-100 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MOCK TESTS & LIVE SERIES */}
      {activeTab === 'MOCKS' && (
        <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                {exam.shortName} Mock Test Series
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                Timed CBT interface with instant All-India percentile, accuracy breakdown, and AI solutions.
              </p>
            </div>
            <Link
              href={`/create?exam=${exam.slug}`}
              className="px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors flex items-center gap-1.5 shrink-0"
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>Upload Custom Mock Paper</span>
            </Link>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'ALL', label: 'All Tests' },
              { id: 'FREE', label: 'Free Tests Only' },
              { id: 'LIVE_RANK', label: 'Live All-India Tests' },
              { id: 'FULL_MOCK', label: 'Full Length Mocks' },
              { id: 'SECTIONAL', label: 'Sectional Boosters' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setMockFilter(f.id as typeof mockFilter)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  mockFilter === f.id
                    ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Test Cards List */}
          <div className="space-y-3">
            {filteredMocks.map((mock) => (
              <div
                key={mock.id}
                className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-400 dark:hover:border-indigo-700 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {mock.isFree ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                        <Unlock className="w-3 h-3" /> Free
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                        <Lock className="w-3 h-3" /> GT Pass
                      </span>
                    )}

                    {mock.type === 'LIVE_RANK' ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center gap-1">
                        <Radio className="w-3 h-3 animate-pulse" /> {mock.typeLabel}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                        {mock.typeLabel}
                      </span>
                    )}

                    <span className="text-[11px] text-zinc-400 font-medium">{mock.attemptsLabel}</span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                    {mock.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
                    <span>{mock.questions} Questions</span>
                    <span>•</span>
                    <span>{mock.marks} Marks</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {mock.durationMinutes} Mins
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Languages className="w-3.5 h-3.5" /> {mock.languages.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href="/browse"
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      mock.isFree
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                        : 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90'
                    }`}
                  >
                    <span>{mock.isFree ? 'Start Test' : 'Browse Live Mocks'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PREVIOUS YEAR PAPERS (PYQS) */}
      {activeTab === 'PYQS' && (
        <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                {exam.shortName} Previous Year Question Papers
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                Attempt authentic past papers as timed mocks or upload your own PYQ PDF for instant AI key solving.
              </p>
            </div>
            <Link
              href={`/create?exam=${exam.slug}`}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shrink-0 shadow-sm"
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>Upload Past Paper PDF</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pyqs.map((paper) => (
              <div
                key={paper.id}
                className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 flex flex-col justify-between gap-4 hover:border-emerald-400 dark:hover:border-emerald-700 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      {paper.year} Paper
                    </span>
                    {paper.isFree ? (
                      <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <Unlock className="w-3.5 h-3.5" /> Free Access
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" /> GT Pass
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-sm text-zinc-900 dark:text-white">
                    {paper.title}
                  </h3>
                  <p className="text-xs text-zinc-500">{paper.shift}</p>
                  <div className="flex items-center gap-3 text-xs text-zinc-500 pt-1">
                    <span>{paper.questions} Qs</span>
                    <span>•</span>
                    <span>{paper.durationMinutes} Mins</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-zinc-200/70 dark:border-zinc-700/60">
                  <Link
                    href="/browse"
                    className="flex-1 py-2 px-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-xs text-center hover:opacity-90 transition-opacity"
                  >
                    Attempt as Mock
                  </Link>
                  <Link
                    href={`/create?exam=${exam.slug}`}
                    className="py-2 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    Import PDF
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SYLLABUS & WEIGHTAGE */}
      {activeTab === 'SYLLABUS' && (
        <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                Syllabus & High-Yield Subject Weightage
              </h2>
            </div>
            <span className="text-xs text-zinc-400">Based on recent exam recall trends</span>
          </div>

          <div className="space-y-4">
            {exam.highYieldSubjects.map((sub, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                      {i + 1}
                    </span>
                    <strong className="text-sm text-zinc-900 dark:text-white">{sub.name}</strong>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold">
                      {sub.weightage} Weightage
                    </span>
                    <span className="text-zinc-500 font-medium">({sub.questionCount})</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-zinc-400 mr-1">High-Yield Topics:</span>
                  {sub.highYieldTopics.map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: CUT-OFFS & FAQS */}
      {activeTab === 'CUTOFFS' && (
        <div className="space-y-8">
          {exam.cutoffTrends && exam.cutoffTrends.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                  {exam.shortName} Previous Year Cut-Off Trends
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 uppercase">
                      <th className="py-3 px-3">Year</th>
                      <th className="py-3 px-3">Stage</th>
                      <th className="py-3 px-3">General (UR)</th>
                      <th className="py-3 px-3">OBC / EWS</th>
                      <th className="py-3 px-3">SC / ST</th>
                      <th className="py-3 px-3">Out Of</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {exam.cutoffTrends.map((row, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-3 px-3 font-bold text-zinc-900 dark:text-white">{row.year}</td>
                        <td className="py-3 px-3 text-zinc-600 dark:text-zinc-300">{row.stage}</td>
                        <td className="py-3 px-3 font-bold text-indigo-600 dark:text-indigo-400">{row.general}</td>
                        <td className="py-3 px-3 text-zinc-700 dark:text-zinc-300">{row.obc}</td>
                        <td className="py-3 px-3 text-zinc-700 dark:text-zinc-300">{row.scSt}</td>
                        <td className="py-3 px-3 text-zinc-500">{row.totalMarks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Frequently Asked Questions */}
          <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <HelpCircle className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                {exam.shortName} Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {exam.faqs.map((faq, fIdx) => (
                <div
                  key={fIdx}
                  className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40 space-y-1.5"
                >
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">Q:</span> {faq.question}
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pl-5">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
