import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getExamBySlug,
  ALL_EXAMS,
  getExamMockSeries,
  getExamPYQs,
} from '@/lib/examsData';
import ExamHubTabs from '@/components/ExamHubTabs';
import {
  Swords,
  ArrowRight,
  BookOpen,
  ShieldCheck,
  FileUp,
  Users,
} from 'lucide-react';

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_EXAMS.map((exam) => ({
    slug: exam.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exam = getExamBySlug(slug);
  if (!exam) {
    return { title: 'Exam Not Found — GrandTest' };
  }
  return {
    title: `${exam.name} Mock Tests, PYQs, Pattern & Cut-Offs — GrandTest`,
    description: exam.description,
  };
}

export default async function RootExamHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = getExamBySlug(slug);

  if (!exam) {
    notFound();
  }

  const mockSeries = getExamMockSeries(exam);
  const pyqs = getExamPYQs(exam);

  return (
    <div className="flex-1 flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-full py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <Link href="/" className="hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/exams" className="hover:text-indigo-600 transition-colors">
            {exam.categoryLabel}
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
                {exam.aspirantsCount && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {exam.aspirantsCount}
                  </span>
                )}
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
                  href="/browse"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Take Full Grand Mock</span>
                </Link>

                <Link
                  href={`/create?exam=${exam.slug}`}
                  className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs transition-colors flex items-center gap-1.5"
                >
                  <FileUp className="w-4 h-4" />
                  <span>Host {exam.shortName} Test</span>
                </Link>

                {exam.competeGoal && (
                  <Link
                    href="/compete"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-105"
                  >
                    <Swords className="w-4 h-4" />
                    <span>Play 1v1 Compete Battle</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Quick Specs Highlight Box */}
            <div className="w-full md:w-72 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-3 shrink-0">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 block border-b border-zinc-200 dark:border-zinc-700 pb-2">
                Exam Key Specifications
              </span>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">Total Questions</span>
                  <strong className="text-zinc-900 dark:text-white text-right">{exam.specs.totalQuestions}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">Duration</span>
                  <strong className="text-zinc-900 dark:text-white text-right">{exam.specs.durationText}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">Marking Scheme</span>
                  <strong className="text-emerald-600 dark:text-emerald-400 font-mono text-right">
                    {exam.specs.markingScheme}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">Negative Penalty</span>
                  <strong className="text-red-500 text-right">{exam.specs.negativePercentage}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">Test Mode</span>
                  <strong className="text-zinc-900 dark:text-white text-right">{exam.specs.examMode}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">Frequency</span>
                  <strong className="text-zinc-900 dark:text-white text-right">{exam.specs.frequency}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Testbook-Style Tabs */}
        <ExamHubTabs exam={exam} mockSeries={mockSeries} pyqs={pyqs} />

        {/* Bottom CTA to explore all exams */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <div>
            <span className="text-xs font-semibold text-zinc-500">Preparing for multiple exams?</span>
            <p className="text-sm font-bold text-zinc-900 dark:text-white">
              Browse all {ALL_EXAMS.length} SSC, Banking, Railways, Medical, Engineering & Govt exam portals
            </p>
          </div>
          <Link
            href="/exams"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all shrink-0"
          >
            <span>View All Exams</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
