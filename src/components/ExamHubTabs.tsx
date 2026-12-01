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
  Lightbulb,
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
    <div className="space-y-6">
      {/* Sticky Sub-Navigation Tabs */}
      <div className="sticky top-16 z-30 bg-slate-50/95 dark:bg-zinc-950/95 backdrop-blur-sm py-2 -mx-2 px-2 border-b border-slate-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400'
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
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800 pb-4">
              <Award className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Official Exam Pattern & Marking Rules
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <span className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Correct Answer
                </span>
                <div className="text-2xl font-extrabold text-emerald-800 dark:text-emerald-200 font-mono">
                  +{exam.specs.positiveMark}
                </div>
                <p className="text-[11px] text-emerald-700/80">Awarded for each correct response.</p>
              </div>

              <div className="p-4 rounded-xl bg-red-50/70 dark:bg-red-950/40 border border-red-200 dark:border-red-800 space-y-1">
                <span className="text-[11px] font-bold uppercase text-red-700 dark:text-red-300 flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5" /> Incorrect Answer
                </span>
                <div className="text-2xl font-extrabold text-red-800 dark:text-red-200 font-mono">
                  −{exam.specs.negativeMark}
                </div>
                <p className="text-[11px] text-red-700/80">
                  {exam.specs.negativeMark === 0
                    ? 'Zero negative marking in this exam.'
                    : `${exam.specs.negativePercentage} deducted for wrong attempts.`}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 space-y-1">
                <span className="text-[11px] font-bold uppercase text-slate-600 dark:text-zinc-400 flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Unattempted
                </span>
                <div className="text-2xl font-extrabold text-slate-800 dark:text-zinc-200 font-mono">0</div>
                <p className="text-[11px] text-slate-500">No penalty for leaving questions blank.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800 space-y-1">
                <strong className="text-slate-800 dark:text-zinc-200 block font-semibold">Question Types</strong>
                <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {exam.patternOverview.questionFormat}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800 space-y-1">
                <strong className="text-slate-800 dark:text-zinc-200 block font-semibold">Section Structure</strong>
                <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {exam.patternOverview.sections}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800 space-y-1">
                <strong className="text-slate-800 dark:text-zinc-200 block font-semibold">Qualifying Criteria</strong>
                <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {exam.patternOverview.passCriteria}
                </p>
              </div>
            </div>
          </div>

          {/* Strategy Tips */}
          <div className="bg-slate-900 dark:bg-zinc-900 p-6 rounded-xl text-white border border-slate-800 space-y-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-400" />
              <h2 className="text-base font-bold">Preparation Strategy for {exam.shortName}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {exam.strategyTips.map((tip, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-slate-800/70 border border-slate-700/70 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Tip {idx + 1}
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MOCK TESTS & LIVE SERIES */}
      {activeTab === 'MOCKS' && (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                {exam.shortName} Mock Test Series
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Timed CBT interface with percentile calculation, accuracy breakdown, and detailed solutions.
              </p>
            </div>
            <Link
              href={`/create?exam=${exam.slug}`}
              className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 text-xs font-semibold hover:bg-slate-200/70 transition-colors flex items-center gap-1.5 shrink-0"
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>Upload Custom Mock</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'ALL', label: 'All Tests' },
              { id: 'FREE', label: 'Free Tests' },
              { id: 'LIVE_RANK', label: 'Live All-India Tests' },
              { id: 'FULL_MOCK', label: 'Full Mocks' },
              { id: 'SECTIONAL', label: 'Sectional Tests' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setMockFilter(f.id as typeof mockFilter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  mockFilter === f.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredMocks.map((mock) => (
              <div
                key={mock.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/40 dark:bg-zinc-800/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-blue-500 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {mock.isFree ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                        <Unlock className="w-3 h-3" /> Free
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                        <Lock className="w-3 h-3" /> GT Pass
                      </span>
                    )}

                    {mock.type === 'LIVE_RANK' ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-200 flex items-center gap-1">
                        <Radio className="w-3 h-3" /> {mock.typeLabel}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-slate-200/70 dark:bg-zinc-700 text-slate-700 dark:text-zinc-300">
                        {mock.typeLabel}
                      </span>
                    )}

                    <span className="text-[11px] text-slate-400 font-medium">{mock.attemptsLabel}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {mock.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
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

                <Link
                  href="/browse"
                  className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 ${
                    mock.isFree
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90'
                  }`}
                >
                  <span>{mock.isFree ? 'Start Test' : 'View Series'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PREVIOUS YEAR PAPERS */}
      {activeTab === 'PYQS' && (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                {exam.shortName} Previous Year Question Papers
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Attempt past exam papers as timed mocks or import your own PYQ PDF in Creator Studio.
              </p>
            </div>
            <Link
              href={`/create?exam=${exam.slug}`}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shrink-0"
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>Upload Past Paper PDF</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pyqs.map((paper) => (
              <div
                key={paper.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/40 dark:bg-zinc-800/30 flex flex-col justify-between gap-4 hover:border-emerald-500 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-200/70 dark:bg-zinc-700 text-slate-800 dark:text-zinc-200">
                      {paper.year} Paper
                    </span>
                    {paper.isFree ? (
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <Unlock className="w-3.5 h-3.5" /> Free Access
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" /> GT Pass
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{paper.title}</h3>
                  <p className="text-xs text-slate-500">{paper.shift}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>{paper.questions} Qs</span>
                    <span>•</span>
                    <span>{paper.durationMinutes} Mins</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-zinc-700/60">
                  <Link
                    href="/browse"
                    className="flex-1 py-2 px-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs text-center hover:opacity-90 transition-opacity"
                  >
                    Attempt as Mock
                  </Link>
                  <Link
                    href={`/create?exam=${exam.slug}`}
                    className="py-2 px-3 rounded-lg border border-slate-200 dark:border-zinc-700 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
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
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Syllabus & Subject Weightage
              </h2>
            </div>
            <span className="text-xs text-slate-400">Based on recent exam trends</span>
          </div>

          <div className="space-y-3">
            {exam.highYieldSubjects.map((sub, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/40 dark:bg-zinc-800/30 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs flex items-center justify-center">
                      {i + 1}
                    </span>
                    <strong className="text-sm text-slate-900 dark:text-white">{sub.name}</strong>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold">
                      {sub.weightage} Weightage
                    </span>
                    <span className="text-slate-500 font-medium">({sub.questionCount})</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1">Key Topics:</span>
                  {sub.highYieldTopics.map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-300"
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
        <div className="space-y-6">
          {exam.cutoffTrends && exam.cutoffTrends.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800 pb-4">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {exam.shortName} Previous Year Cut-Off Trends
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-500 uppercase">
                      <th className="py-3 px-3">Year</th>
                      <th className="py-3 px-3">Stage</th>
                      <th className="py-3 px-3">General (UR)</th>
                      <th className="py-3 px-3">OBC / EWS</th>
                      <th className="py-3 px-3">SC / ST</th>
                      <th className="py-3 px-3">Out Of</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                    {exam.cutoffTrends.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-zinc-800/40">
                        <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{row.year}</td>
                        <td className="py-3 px-3 text-slate-600 dark:text-zinc-300">{row.stage}</td>
                        <td className="py-3 px-3 font-bold text-blue-600 dark:text-blue-400">{row.general}</td>
                        <td className="py-3 px-3 text-slate-700 dark:text-zinc-300">{row.obc}</td>
                        <td className="py-3 px-3 text-slate-700 dark:text-zinc-300">{row.scSt}</td>
                        <td className="py-3 px-3 text-slate-500">{row.totalMarks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800 pb-4">
              <HelpCircle className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {exam.shortName} Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {exam.faqs.map((faq, fIdx) => (
                <div
                  key={fIdx}
                  className="p-4 rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/40 dark:bg-zinc-800/40 space-y-1.5"
                >
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {faq.question}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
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
