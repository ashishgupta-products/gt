import React from 'react';
import {
  Landmark,
  Building2,
  TrainFront,
  Stethoscope,
  Compass,
  BookOpenCheck,
  Scale,
  Shield,
  BadgeCheck,
  TrendingUp,
  Layers,
  ScrollText,
  Umbrella,
  HeartPulse,
  Gavel,
  Building,
  Briefcase,
} from 'lucide-react';
import { ExamCategoryId } from '@/lib/examsData';

const CATEGORY_STYLE: Record<
  string,
  { bg: string; text: string; ring: string }
> = {
  MEDICAL: {
    bg: 'bg-teal-50 dark:bg-teal-950/50',
    text: 'text-teal-700 dark:text-teal-300',
    ring: 'border-teal-200/80 dark:border-teal-800/60',
  },
  NURSING: {
    bg: 'bg-rose-50 dark:bg-rose-950/50',
    text: 'text-rose-700 dark:text-rose-300',
    ring: 'border-rose-200/80 dark:border-rose-800/60',
  },
  ENGINEERING: {
    bg: 'bg-sky-50 dark:bg-sky-950/50',
    text: 'text-sky-700 dark:text-sky-300',
    ring: 'border-sky-200/80 dark:border-sky-800/60',
  },
  SSC: {
    bg: 'bg-blue-50 dark:bg-blue-950/50',
    text: 'text-blue-700 dark:text-blue-300',
    ring: 'border-blue-200/80 dark:border-blue-800/60',
  },
  BANKING: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/50',
    text: 'text-emerald-700 dark:text-emerald-300',
    ring: 'border-emerald-200/80 dark:border-emerald-800/60',
  },
  INSURANCE: {
    bg: 'bg-cyan-50 dark:bg-cyan-950/50',
    text: 'text-cyan-700 dark:text-cyan-300',
    ring: 'border-cyan-200/80 dark:border-cyan-800/60',
  },
  RAILWAYS: {
    bg: 'bg-orange-50 dark:bg-orange-950/50',
    text: 'text-orange-700 dark:text-orange-300',
    ring: 'border-orange-200/80 dark:border-orange-800/60',
  },
  TEACHING: {
    bg: 'bg-amber-50 dark:bg-amber-950/50',
    text: 'text-amber-700 dark:text-amber-300',
    ring: 'border-amber-200/80 dark:border-amber-800/60',
  },
  CIVIL_SERVICES: {
    bg: 'bg-slate-100 dark:bg-zinc-800',
    text: 'text-slate-700 dark:text-zinc-200',
    ring: 'border-slate-200 dark:border-zinc-700',
  },
  DEFENCE: {
    bg: 'bg-amber-50 dark:bg-amber-950/50',
    text: 'text-amber-700 dark:text-amber-300',
    ring: 'border-amber-200/80 dark:border-amber-800/60',
  },
  STATE_GOVT: {
    bg: 'bg-indigo-50 dark:bg-indigo-950/50',
    text: 'text-indigo-700 dark:text-indigo-300',
    ring: 'border-indigo-200/80 dark:border-indigo-800/60',
  },
  POLICE: {
    bg: 'bg-blue-50 dark:bg-blue-950/50',
    text: 'text-blue-800 dark:text-blue-300',
    ring: 'border-blue-200/80 dark:border-blue-800/60',
  },
  JUDICIARY: {
    bg: 'bg-slate-100 dark:bg-zinc-800',
    text: 'text-slate-800 dark:text-zinc-200',
    ring: 'border-slate-300 dark:border-zinc-700',
  },
  REGULATORY: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/50',
    text: 'text-emerald-800 dark:text-emerald-300',
    ring: 'border-emerald-200/80 dark:border-emerald-800/60',
  },
  MANAGEMENT: {
    bg: 'bg-slate-100 dark:bg-zinc-800',
    text: 'text-slate-700 dark:text-zinc-200',
    ring: 'border-slate-200 dark:border-zinc-700',
  },
  PLACEMENT: {
    bg: 'bg-sky-50 dark:bg-sky-950/50',
    text: 'text-sky-800 dark:text-sky-300',
    ring: 'border-sky-200/80 dark:border-sky-800/60',
  },
  ALL: {
    bg: 'bg-slate-100 dark:bg-zinc-800',
    text: 'text-slate-700 dark:text-zinc-200',
    ring: 'border-slate-200 dark:border-zinc-700',
  },
};

export function getExamMonogram(shortName: string): string {
  const clean = shortName.replace(/[^A-Za-z0-9\s]/g, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase() || 'EX';
}

export function CategoryIcon({
  category,
  className = 'w-4 h-4',
}: {
  category: ExamCategoryId | 'ALL' | string;
  className?: string;
}) {
  switch (category) {
    case 'SSC':
      return <Landmark className={className} />;
    case 'BANKING':
      return <Building2 className={className} />;
    case 'INSURANCE':
      return <Umbrella className={className} />;
    case 'RAILWAYS':
      return <TrainFront className={className} />;
    case 'MEDICAL':
      return <Stethoscope className={className} />;
    case 'NURSING':
      return <HeartPulse className={className} />;
    case 'ENGINEERING':
      return <Compass className={className} />;
    case 'TEACHING':
      return <BookOpenCheck className={className} />;
    case 'CIVIL_SERVICES':
      return <Scale className={className} />;
    case 'DEFENCE':
      return <Shield className={className} />;
    case 'STATE_GOVT':
      return <ScrollText className={className} />;
    case 'POLICE':
      return <BadgeCheck className={className} />;
    case 'JUDICIARY':
      return <Gavel className={className} />;
    case 'REGULATORY':
      return <Building className={className} />;
    case 'MANAGEMENT':
      return <TrendingUp className={className} />;
    case 'PLACEMENT':
      return <Briefcase className={className} />;
    default:
      return <Layers className={className} />;
  }
}

export function ExamEmblem({
  shortName,
  category,
  size = 'md',
}: {
  shortName: string;
  category: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const style = CATEGORY_STYLE[category] || CATEGORY_STYLE.ALL;
  const mono = getExamMonogram(shortName);

  const dims =
    size === 'sm'
      ? 'w-7 h-7 text-[10px] rounded-full'
      : size === 'lg'
      ? 'w-14 h-14 text-lg rounded-xl'
      : 'w-10 h-10 text-xs rounded-lg';

  return (
    <div
      className={`${dims} ${style.bg} ${style.text} border ${style.ring} flex items-center justify-center font-extrabold tracking-tight shrink-0`}
    >
      {mono}
    </div>
  );
}
