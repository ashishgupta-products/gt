'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ALL_EXAMS, EXAM_CATEGORIES, ExamCategoryId } from '@/lib/examsData';
import {
  Sparkles,
  BookOpen,
  PlusCircle,
  LogOut,
  LayoutDashboard,
  KeyRound,
  Zap,
  ChevronDown,
  ChevronRight,
  Swords,
  Search,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const MEGA_MENU_CATEGORIES = EXAM_CATEGORIES.filter((c) => c.id !== 'ALL');

export default function Navbar() {
  const { user, logout, loginDemo, loading } = useAuth();
  const router = useRouter();

  // Mega-menu state
  const [examsMenuOpen, setExamsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ExamCategoryId>('SSC');
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  // Unified Search / Test Code state
  const [searchText, setSearchText] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Demo dropdown & mobile drawer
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

  // Close dropdowns on outside click or Escape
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

    // If single uppercase/alphanumeric code with no spaces (e.g. GT2026) and no exact exam match, treat as test code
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
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 dark:bg-zinc-950/95 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand + Primary Nav + Exams Mega-Menu */}
        <div className="flex items-center gap-5">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 fill-white/20" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-zinc-900 via-indigo-950 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-400 bg-clip-text text-transparent">
                GrandTest
              </span>
              <span className="text-[9px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold -mt-1">
                AI MCQ Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5">
            {/* Testbook-style Exams Mega-Menu Trigger */}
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
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-zinc-700 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400'
                }`}
              >
                <span>Exams</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    examsMenuOpen ? 'rotate-180 text-indigo-600' : ''
                  }`}
                />
              </button>

              {/* Two-Pane Mega-Menu Panel (Testbook layout) */}
              {examsMenuOpen && (
                <div
                  onMouseEnter={openMegaMenu}
                  onMouseLeave={scheduleCloseMegaMenu}
                  className="absolute left-0 top-full pt-1.5 z-50"
                >
                  <div className="w-[820px] xl:w-[900px] bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex">
                    {/* Left Pane: Categories */}
                    <div className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-2 max-h-[430px] overflow-y-auto shrink-0">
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
                                ? 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-900 dark:text-white font-semibold'
                                : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-6 h-6 rounded-md bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-sm shrink-0">
                                {cat.icon}
                              </span>
                              <span className="text-[13px] truncate">{cat.label}</span>
                            </div>
                            <ChevronRight
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Pane: 3-Column Exam Pill Cards */}
                    <div className="flex-1 bg-zinc-50/70 dark:bg-zinc-900/60 p-4 flex flex-col justify-between max-h-[430px] overflow-y-auto">
                      <div>
                        <div className="flex items-center justify-between mb-3 px-0.5">
                          <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                            {MEGA_MENU_CATEGORIES.find((c) => c.id === activeCategory)?.label} ({activeCategoryExams.length})
                          </span>
                          <Link
                            href="/exams"
                            onClick={() => setExamsMenuOpen(false)}
                            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                          >
                            <span>Explore All {ALL_EXAMS.length} Exams</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 xl:grid-cols-3 gap-2.5">
                          {activeCategoryExams.map((exam) => (
                            <Link
                              key={exam.slug}
                              href={`/${exam.slug}`}
                              onClick={() => setExamsMenuOpen(false)}
                              className="group flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-600 shadow-2xs hover:shadow-sm transition-all"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-7 h-7 rounded-full bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-sm shrink-0">
                                  {exam.icon}
                                </span>
                                <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate">
                                  {exam.shortName}
                                </span>
                              </div>
                              <ChevronRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 shrink-0" />
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                        <span className="text-zinc-500">
                          Need a custom college or coaching test?
                        </span>
                        <Link
                          href="/create"
                          onClick={() => setExamsMenuOpen(false)}
                          className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>Upload PDF / DOCX Paper</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/browse"
              className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>Test Series</span>
            </Link>

            <Link
              href="/compete"
              className="text-xs font-bold text-amber-700 dark:text-amber-300 hover:text-amber-600 flex items-center gap-1.5 transition-all px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 shadow-2xs hover:scale-105 whitespace-nowrap"
            >
              <Swords className="w-3.5 h-3.5" />
              <span>Compete 1v1</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </Link>

            <Link
              href="/create"
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Host Test</span>
            </Link>

            {user && (
              <Link
                href="/dashboard"
                className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
            )}

            {user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className="text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:text-indigo-600 flex items-center gap-1.5 transition-colors px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Right Section: Unified Search / Join Code + User Actions */}
        <div className="flex items-center gap-2.5">
          {/* Unified Search Bar (Search Exams or Test Code) */}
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
                className="w-52 xl:w-60 text-xs pl-3.5 pr-9 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
              />
              <button
                type="submit"
                aria-label="Search exams or join test code"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-indigo-600 cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Live Search Dropdown */}
            {searchFocused && searchText.trim().length > 0 && (
              <div className="absolute right-0 mt-1.5 w-72 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl py-2 z-50">
                {searchMatches.length > 0 && (
                  <div>
                    <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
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
                        className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-base">{ex.icon}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                              {ex.name}
                            </div>
                            <div className="text-[10px] text-zinc-500 truncate">{ex.categoryLabel}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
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
                    className="w-full text-left px-3 py-2 mt-1 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5" />
                      Join Test Code: <span className="font-mono">{searchText.trim().toUpperCase()}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {searchMatches.length === 0 && !/^[A-Za-z0-9]{4,10}$/.test(searchText.trim()) && (
                  <div className="px-3 py-2 text-xs text-zinc-500">
                    No exam matches.{' '}
                    <Link
                      href="/exams"
                      onClick={() => setSearchFocused(false)}
                      className="text-indigo-600 font-semibold hover:underline"
                    >
                      Browse all {ALL_EXAMS.length} portals
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User state */}
          {!loading && (
            <>
              {user ? (
                <div className="flex items-center gap-2.5">
                  <div className="hidden sm:flex flex-col text-right">
                    <span className="text-xs font-semibold text-zinc-900 dark:text-white leading-tight">
                      {user.name}
                    </span>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 capitalize">
                      {user.role === 'ADMIN'
                        ? 'Platform Admin'
                        : user.role === 'CREATOR'
                        ? 'Educator / Creator'
                        : 'Student'}
                    </span>
                  </div>
                  <button
                    onClick={() => logout()}
                    title="Sign Out"
                    className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-red-600 hover:border-red-200 dark:hover:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  {/* Quick Demo Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setDemoMenuOpen(!demoMenuOpen)}
                      className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-950 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>Demo</span>
                      <ChevronDown className="w-3 h-3" />
                    </button>

                    {demoMenuOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl py-1.5 z-50">
                        <div className="px-3 py-1 text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
                          1-Click Demo Login
                        </div>
                        <button
                          type="button"
                          onClick={() => handleQuickDemo('CREATOR')}
                          disabled={demoSigningIn}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 flex items-center justify-between cursor-pointer"
                        >
                          <span>👨‍🏫 Demo Educator</span>
                          <span className="text-[10px] text-zinc-400">Creator</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickDemo('STUDENT')}
                          disabled={demoSigningIn}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-violet-50 dark:hover:bg-violet-950/50 hover:text-violet-600 flex items-center justify-between cursor-pointer"
                        >
                          <span>🎓 Demo Student</span>
                          <span className="text-[10px] text-zinc-400">Student</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickDemo('ADMIN')}
                          disabled={demoSigningIn}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-600 flex items-center justify-between cursor-pointer border-t border-zinc-100 dark:border-zinc-800 mt-1 pt-2"
                        >
                          <span>🛡️ Demo Admin</span>
                          <span className="text-[10px] text-emerald-600 font-bold">Admin</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/auth?mode=login"
                    className="px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/auth?mode=register"
                    className="px-3.5 py-2 text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg shadow-sm transition-all whitespace-nowrap"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </>
          )}

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              placeholder="Search exams or test code..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full text-xs pl-3.5 pr-9 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white"
            />
            <button type="submit" className="absolute right-3 text-zinc-400">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <Link
              href="/exams"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white"
            >
              🎓 All Exams ({ALL_EXAMS.length})
            </Link>
            <Link
              href="/browse"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white"
            >
              📚 Test Series
            </Link>
            <Link
              href="/compete"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300"
            >
              ⚔️ Compete 1v1
            </Link>
            <Link
              href="/create"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300"
            >
              ➕ Host Test
            </Link>
          </div>

          {!user && (
            <div className="flex items-center gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => handleQuickDemo('STUDENT')}
                className="flex-1 py-2 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold"
              >
                Demo Student
              </button>
              <Link
                href="/auth?mode=register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-2 rounded-lg bg-emerald-500 text-white text-center text-xs font-bold"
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
