import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getExamBySlug,
  ALL_EXAMS,
  CORE_EXAM_SLUGS,
  getExamMockSeries,
  getExamPYQs,
} from '@/lib/examsData';
import ExamHubTabs from '@/components/ExamHubTabs';
import { ExamEmblem } from '@/components/ExamEmblem';
import {
  Swords,
  ArrowRight,
  BookOpen,
  ShieldCheck,
  FileUp,
  Users,
} from 'lucide-react';

export const dynamicParams = true;
export const revalidate = 86400;

export function generateStaticParams() {
  return CORE_EXAM_SLUGS.map((slug) => ({
    slug,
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
    <div className="flex-1 flex flex-col bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 min-h-full py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/exams" className="hover:text-blue-600 transition-colors">
            {exam.categoryLabel}
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800 dark:text-zinc-200">{exam.shortName}</span>
        </div>

        {/* Hero Banner */}
        <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700">
                  {exam.categoryLabel}
                </span>
                <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {exam.badge}
                </span>
                {exam.aspirantsCount && (
                  <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-slate-50 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    {exam.aspirantsCount}
                  </span>
                )}
              </div>

              <div className="flex items-start gap-4">
                <ExamEmblem shortName={exam.shortName} category={exam.category} size="lg" />
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {exam.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Conducted by: <strong className="text-slate-700 dark:text-zinc-300">{exam.conductingBody}</strong>
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {exam.description}
              </p>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/browse"
                  className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-2 transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Take Mock Test</span>
                </Link>

                <Link
                  href={`/create?exam=${exam.slug}`}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-semibold text-xs transition-colors flex items-center gap-1.5"
                >
                  <FileUp className="w-4 h-4" />
                  <span>Host {exam.shortName} Test</span>
                </Link>

                {exam.competeGoal && (
                  <Link
                    href="/compete"
                    className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors"
                  >
                    <Swords className="w-4 h-4" />
                    <span>Play 1v1 Battle</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Quick Specs Highlight Box */}
            <div className="w-full md:w-72 p-4 rounded-xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700 space-y-3 shrink-0">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block border-b border-slate-200 dark:border-zinc-700 pb-2">
                Exam Specifications
              </span>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 shrink-0">Questions</span>
                  <strong className="text-slate-900 dark:text-white text-right">{exam.specs.totalQuestions}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 shrink-0">Duration</span>
                  <strong className="text-slate-900 dark:text-white text-right">{exam.specs.durationText}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 shrink-0">Marking</span>
                  <strong className="text-emerald-700 dark:text-emerald-400 font-mono text-right">
                    {exam.specs.markingScheme}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 shrink-0">Negative</span>
                  <strong className="text-red-600 dark:text-red-400 text-right">{exam.specs.negativePercentage}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 shrink-0">Mode</span>
                  <strong className="text-slate-900 dark:text-white text-right">{exam.specs.examMode}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 shrink-0">Cycle</span>
                  <strong className="text-slate-900 dark:text-white text-right">{exam.specs.frequency}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Tabs */}
        <ExamHubTabs exam={exam} mockSeries={mockSeries} pyqs={pyqs} />

        {/* Bottom Directory CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
          <div>
            <span className="text-xs font-medium text-slate-500">Preparing for multiple exams?</span>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              Browse all {ALL_EXAMS.length} exam portals across SSC, Banking, Railways, Medical, Police & Engineering
            </p>
          </div>
          <Link
            href="/exams"
            className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity shrink-0"
          >
            <span>View All Exams</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
