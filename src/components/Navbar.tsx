'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ALL_EXAMS, EXAM_CATEGORIES, ExamCategoryId } from '@/lib/examsData';
import { CategoryIcon, ExamEmblem } from '@/components/ExamEmblem';
import {
  BookOpen,
  PlusCircle,
  LogOut,
  LayoutDashboard,
  KeyRound,
  ChevronDown,
  ChevronRight,
  Swords,
  Search,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  GraduationCap,
} from 'lucide-react';

const MEGA_MENU_CATEGORIES = EXAM_CATEGORIES.filter((c) => c.id !== 'ALL');

export default function Navbar() {
  const { user, logout, loginDemo, loading } = useAuth();
  const router = useRouter();

  const [examsMenuOpen, setExamsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ExamCategoryId>('SSC');
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  const [searchText, setSearchText] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const [demoMenuOpen, setDemoMenuOpen] = useState(false);
  const [demoSigningIn, setDemoSigningIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openMegaMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setExamsMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setExamsMenuOpen(false);
    }, 150);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setExamsMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExamsMenuOpen(false);
        setSearchFocused(false);
        setDemoMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const activeCategoryExams = useMemo(
    () => ALL_EXAMS.filter((ex) => ex.category === activeCategory),
    [activeCategory]
  );

  const searchMatches = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return [];
    return ALL_EXAMS.filter(
      (ex) =>
        ex.name.toLowerCase().includes(q) ||
        ex.shortName.toLowerCase().includes(q) ||
        ex.categoryLabel.toLowerCase().includes(q) ||
        ex.conductingBody.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchText]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchText.trim();
    if (!trimmed) return;

    const exactExam = ALL_EXAMS.find(
      (ex) =>
        ex.shortName.toLowerCase() === trimmed.toLowerCase() ||
        ex.slug.toLowerCase() === trimmed.toLowerCase()
    );
    if (exactExam) {
      setSearchFocused(false);
      setSearchText('');
      router.push(`/${exactExam.slug}`);
      return;
    }

    if (/^[A-Za-z0-9]{4,10}$/.test(trimmed) && searchMatches.length === 0) {
      setSearchFocused(false);
      setSearchText('');
      router.push(`/test/${trimmed.toUpperCase()}`);
      return;
    }

    if (searchMatches.length > 0) {
      setSearchFocused(false);
      setSearchText('');
      router.push(`/${searchMatches[0].slug}`);
    } else {
      setSearchFocused(false);
      router.push('/exams');
    }
  };

  const handleQuickDemo = async (role: 'ADMIN' | 'CREATOR' | 'STUDENT') => {
    setDemoSigningIn(true);
    setDemoMenuOpen(false);
    try {
      const res = await loginDemo(role);
      if (res.success) {
        router.push(role === 'ADMIN' ? '/admin' : '/dashboard');
      }
    } finally {
      setDemoSigningIn(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand + Primary Nav */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-blue-600 flex items-center justify-center text-white font-extrabold text-xs tracking-tight">
              GT
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
              GrandTest
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5">
            {/* Exams Mega-Menu */}
            <div
              ref={megaMenuRef}
              className="relative"
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
            >
              <button
                type="button"
                onClick={() => setExamsMenuOpen((prev) => !prev)}
                aria-expanded={examsMenuOpen}
                className={`text-sm font-semibold flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                  examsMenuOpen
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                <span>Exams</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    examsMenuOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>

              {examsMenuOpen && (
                <div
                  onMouseEnter={openMegaMenu}
                  onMouseLeave={scheduleCloseMegaMenu}
                  className="absolute left-0 top-full pt-1.5 z-50"
                >
                  <div className="w-[820px] xl:w-[880px] bg-white dark:bg-zinc-950 rounded-xl border border-slate-200 dark:border-zinc-800 shadow-xl overflow-hidden flex">
                    {/* Left Pane: Categories */}
                    <div className="w-64 border-r border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-2 max-h-[430px] overflow-y-auto shrink-0">
                      {MEGA_MENU_CATEGORIES.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseEnter={() => setActiveCategory(cat.id as ExamCategoryId)}
                            onClick={() => setActiveCategory(cat.id as ExamCategoryId)}
                            className={`w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-white font-semibold'
                                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-900'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <CategoryIcon
                                category={cat.id}
                                className={`w-4 h-4 shrink-0 ${
                                  isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
                                }`}
                              />
                              <span className="text-[13px] truncate">{cat.label}</span>
                            </div>
                            <ChevronRight
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Pane: 3-Column Exam Cards */}
                    <div className="flex-1 bg-slate-50/70 dark:bg-zinc-900/60 p-4 flex flex-col justify-between max-h-[430px] overflow-y-auto">
                      <div>
                        <div className="flex items-center justify-between mb-3 px-0.5">
                          <span className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                            {MEGA_MENU_CATEGORIES.find((c) => c.id === activeCategory)?.label} ({activeCategoryExams.length})
                          </span>
                          <Link
                            href={`/exams?category=${activeCategory}`}
                            onClick={() => setExamsMenuOpen(false)}
                            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                          >
                            <span>View all {activeCategoryExams.length}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 xl:grid-cols-3 gap-2">
                          {activeCategoryExams.slice(0, 24).map((exam) => (
                            <Link
                              key={exam.slug}
                              href={`/${exam.slug}`}
                              onClick={() => setExamsMenuOpen(false)}
                              className="group flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <ExamEmblem shortName={exam.shortName} category={exam.category} size="sm" />
                                <span className="text-xs font-semibold text-slate-800 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">
                                  {exam.shortName}
                                </span>
                              </div>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0" />
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                        <span className="text-slate-500">Hosting a coaching or university paper?</span>
                        <Link
                          href="/create"
                          onClick={() => setExamsMenuOpen(false)}
                          className="font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>Upload PDF / DOCX</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/browse"
              className="text-sm font-medium text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-slate-400" />
              <span>Test Series</span>
            </Link>

            <Link
              href="/compete"
              className="text-sm font-medium text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Swords className="w-4 h-4 text-amber-600" />
              <span>Compete 1v1</span>
            </Link>

            <Link
              href="/create"
              className="text-sm font-medium text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4 text-slate-400" />
              <span>Host Test</span>
            </Link>

            {user && (
              <Link
                href="/dashboard"
                className="text-sm font-medium text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <LayoutDashboard className="w-4 h-4 text-slate-400" />
                <span>Dashboard</span>
              </Link>
            )}

            {user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className="text-xs font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Right Section: Search + Auth */}
        <div className="flex items-center gap-2.5">
          <div ref={searchRef} className="relative hidden md:block">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="text"
                placeholder="Search exams or test code..."
                value={searchText}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setSearchFocused(true);
                }}
                className="w-52 xl:w-60 text-xs pl-3.5 pr-9 py-2 rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-colors"
              />
              <button
                type="submit"
                aria-label="Search exams or join test code"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {searchFocused && searchText.trim().length > 0 && (
              <div className="absolute right-0 mt-1.5 w-72 bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-lg py-2 z-50">
                {searchMatches.length > 0 && (
                  <div>
                    <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Matching Exams
                    </div>
                    {searchMatches.map((ex) => (
                      <Link
                        key={ex.slug}
                        href={`/${ex.slug}`}
                        onClick={() => {
                          setSearchFocused(false);
                          setSearchText('');
                        }}
                        className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <ExamEmblem shortName={ex.shortName} category={ex.category} size="sm" />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                              {ex.name}
                            </div>
                            <div className="text-[10px] text-slate-500 truncate">{ex.categoryLabel}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}

                {/^[A-Za-z0-9]{4,10}$/.test(searchText.trim()) && (
                  <button
                    type="button"
                    onClick={() => {
                      const code = searchText.trim().toUpperCase();
                      setSearchFocused(false);
                      setSearchText('');
                      router.push(`/test/${code}`);
                    }}
                    className="w-full text-left px-3 py-2 mt-1 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-slate-50 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5" />
                      Join Code: <span className="font-mono">{searchText.trim().toUpperCase()}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {searchMatches.length === 0 && !/^[A-Za-z0-9]{4,10}$/.test(searchText.trim()) && (
                  <div className="px-3 py-2 text-xs text-slate-500">
                    No exam matches.{' '}
                    <Link
                      href="/exams"
                      onClick={() => setSearchFocused(false)}
                      className="text-blue-600 font-semibold hover:underline"
                    >
                      Browse all {ALL_EXAMS.length} exams
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {!loading && (
            <>
              {user ? (
                <div className="flex items-center gap-2.5">
                  <div className="hidden sm:flex flex-col text-right">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white leading-tight">
                      {user.name}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-zinc-400">
                      {user.role === 'ADMIN'
                        ? 'Admin'
                        : user.role === 'CREATOR'
                        ? 'Educator'
                        : 'Student'}
                    </span>
                  </div>
                  <button
                    onClick={() => logout()}
                    title="Sign Out"
                    className="p-2 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-red-600 hover:border-red-200 dark:hover:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setDemoMenuOpen(!demoMenuOpen)}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 hover:bg-slate-200/70 dark:hover:bg-zinc-700 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Demo</span>
                      <ChevronDown className="w-3 h-3" />
                    </button>

                    {demoMenuOpen && (
                      <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-lg py-1.5 z-50">
                        <div className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                          Quick Access
                        </div>
                        <button
                          type="button"
                          onClick={() => handleQuickDemo('CREATOR')}
                          disabled={demoSigningIn}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 flex items-center justify-between cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                            Educator
                          </span>
                          <span className="text-[10px] text-slate-400">Creator</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickDemo('STUDENT')}
                          disabled={demoSigningIn}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 flex items-center justify-between cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                            Student
                          </span>
                          <span className="text-[10px] text-slate-400">Learner</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickDemo('ADMIN')}
                          disabled={demoSigningIn}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 flex items-center justify-between cursor-pointer border-t border-slate-100 dark:border-zinc-800 mt-1 pt-2"
                        >
                          <span className="flex items-center gap-2">
                            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                            Admin
                          </span>
                          <span className="text-[10px] text-blue-600 font-semibold">Console</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/auth?mode=login"
                    className="px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/auth?mode=register"
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              placeholder="Search exams or test code..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full text-xs pl-3.5 pr-9 py-2.5 rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-white"
            />
            <button type="submit" className="absolute right-3 text-slate-400">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <Link
              href="/exams"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-100 dark:bg-zinc-900 text-slate-900 dark:text-white"
            >
              All Exams ({ALL_EXAMS.length})
            </Link>
            <Link
              href="/browse"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-100 dark:bg-zinc-900 text-slate-900 dark:text-white"
            >
              Test Series
            </Link>
            <Link
              href="/compete"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-100 dark:bg-zinc-900 text-slate-900 dark:text-white"
            >
              Compete 1v1
            </Link>
            <Link
              href="/create"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300"
            >
              Host Test
            </Link>
            {user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 p-2.5 rounded-lg bg-slate-900 text-white text-center"
              >
                Admin Console
              </Link>
            )}
          </div>

          {!user && (
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleQuickDemo('STUDENT');
                }}
                className="flex-1 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold"
              >
                Demo Student
              </button>
              <Link
                href="/auth?mode=register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-2 rounded-lg bg-blue-600 text-white text-center text-xs font-semibold"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
