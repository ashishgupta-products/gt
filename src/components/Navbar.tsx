'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  Sparkles,
  BookOpen,
  PlusCircle,
  LogOut,
  LayoutDashboard,
  KeyRound,
  Zap,
  ChevronDown,
  Swords,
  GraduationCap,
} from 'lucide-react';

export default function Navbar() {
  const { user, logout, loginDemo, loading } = useAuth();
  const router = useRouter();
  const [quickCode, setQuickCode] = useState('');
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);
  const [demoSigningIn, setDemoSigningIn] = useState(false);

  const handleQuickJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickCode.trim()) {
      router.push(`/test/${quickCode.trim().toUpperCase()}`);
      setQuickCode('');
    }
  };

  const handleQuickDemo = async (role: 'CREATOR' | 'STUDENT') => {
    setDemoSigningIn(true);
    setDemoMenuOpen(false);
    try {
      const res = await loginDemo(role);
      if (res.success) {
        router.push('/dashboard');
      }
    } finally {
      setDemoSigningIn(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 dark:bg-zinc-950/85 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 fill-white/20" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-zinc-900 via-indigo-950 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-400 bg-clip-text text-transparent">
              GrandTest
            </span>
            <span className="text-[10px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold -mt-1">
              AI MCQ Platform
            </span>
          </div>
        </Link>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/exams"
            className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
          >
            <GraduationCap className="w-4 h-4 text-indigo-500" />
            Exams Hub
          </Link>

          <Link
            href="/browse"
            className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            Browse Tests
          </Link>

          <Link
            href="/compete"
            className="text-sm font-bold text-amber-600 dark:text-amber-400 hover:text-amber-500 flex items-center gap-1.5 transition-all px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 shadow-xs hover:scale-105"
          >
            <Swords className="w-4 h-4" />
            <span>Compete 1v1</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </Link>

          {user && (
            <Link
              href="/dashboard"
              className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
          )}

          {user?.role === 'CREATOR' && (
            <Link
              href="/create"
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1.5 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              Create Test
            </Link>
          )}
        </div>

        {/* Right Section: Code Input + User Actions */}
        <div className="flex items-center gap-3">
          {/* Quick Join By Code */}
          <form onSubmit={handleQuickJoin} className="relative hidden sm:flex items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Test Code (e.g. GT2026)"
                value={quickCode}
                onChange={(e) => setQuickCode(e.target.value)}
                className="w-44 text-xs font-mono tracking-wider uppercase pl-8 pr-14 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder:normal-case placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              />
              <KeyRound className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <button
                type="submit"
                disabled={!quickCode.trim()}
                className="absolute right-1 top-1/2 -translate-y-1/2 px-2 py-1 text-[11px] font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded disabled:opacity-30 disabled:hover:bg-indigo-600 transition-colors"
              >
                Join
              </button>
            </div>
          </form>

          {/* User state */}
          {!loading && (
            <>
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex flex-col text-right">
                    <span className="text-sm font-semibold text-zinc-900 dark:text-white leading-tight">
                      {user.name}
                    </span>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400 capitalize">
                      {user.role === 'CREATOR' ? 'Educator / Creator' : 'Student'}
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
                <div className="flex items-center gap-2">
                  {/* Quick Demo Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setDemoMenuOpen(!demoMenuOpen)}
                      className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-950 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>Demo Login</span>
                      <ChevronDown className="w-3 h-3 ml-0.5" />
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
                      </div>
                    )}
                  </div>

                  <Link
                    href="/auth?mode=login"
                    className="px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/auth?mode=register"
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm shadow-indigo-500/20 transition-all"
                  >
                    Register
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
