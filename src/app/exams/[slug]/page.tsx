import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getExamBySlug, ALL_EXAMS, ExamItem } from '@/lib/examsData';
import {
  Swords,
  Timer,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  BookOpen,
  Award,
  ShieldCheck,
  Sparkles,
  FileText,
  FileUp,
  Share2,
  ChevronRight,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';

export function generateStaticParams() {
  return ALL_EXAMS.map((exam) => ({
    slug: exam.slug,
  }));
}

export default async function ExamHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = getExamBySlug(slug);

  if (!exam) {
    notFound();
  }

  return (
    <div className="flex-1 flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-full py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <Link href="/exams" className="hover:text-indigo-600 transition-colors">
            Exams Hub
          </Link>
          <span>/</span>
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">{exam.shortName}</span>
        </div>

        {/* Hero Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {exam.categoryLabel}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {exam.badge}
                </span>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-4xl shrink-0 shadow-sm">
                  {exam.icon}
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
                    {exam.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-500 mt-1 font-medium">
                    Conducted by: <strong>{exam.conductingBody}</strong>
                  </p>
                </div>
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {exam.description}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/compete"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-105"
                >
                  <Swords className="w-4 h-4" />
                  <span>Play 1v1 Compete Battle</span>
                </Link>

                <Link
                  href="/browse"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Take Full Grand Mock</span>
                </Link>

                <Link
                  href="/create"
                  className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs transition-colors flex items-center gap-1.5"
                >
                  <FileUp className="w-4 h-4" />
                  <span>Host {exam.shortName} Test</span>
                </Link>
              </div>
            </div>

            {/* Quick Specs Highlight Box */}
            <div className="w-full md:w-72 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-3 shrink-0">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 block border-b border-zinc-200 dark:border-zinc-700 pb-2">
                Exam Key Specifications
              </span>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Total Questions</span>
                  <strong className="text-zinc-900 dark:text-white">{exam.specs.totalQuestions}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Duration</span>
                  <strong className="text-zinc-900 dark:text-white">{exam.specs.durationText}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Marking Scheme</span>
                  <strong className="text-emerald-600 dark:text-emerald-400 font-mono">
                    {exam.specs.markingScheme}
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Negative Penalty</span>
                  <strong className="text-red-500">{exam.specs.negativePercentage}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Test Mode</span>
                  <strong className="text-zinc-900 dark:text-white">{exam.specs.examMode}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Frequency</span>
                  <strong className="text-zinc-900 dark:text-white">{exam.specs.frequency}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 space-y-1">
              <strong className="text-zinc-800 dark:text-zinc-200 block font-semibold">Question Types:</strong>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {exam.patternOverview.questionFormat}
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

        {/* High-Yield Subjects & Weightage */}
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

        {/* Bottom CTA to explore all exams */}
        <div className="flex items-center justify-between p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <div>
            <span className="text-xs font-semibold text-zinc-500">Preparing for multiple exams?</span>
            <p className="text-sm font-bold text-zinc-900 dark:text-white">
              Browse all 10+ medical, engineering & civil services portals
            </p>
          </div>
          <Link
            href="/exams"
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
          >
            <span>View All Exams</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
