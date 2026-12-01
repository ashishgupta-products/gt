'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { User, GraduationCap, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const nextUrl = searchParams.get('next') || '/dashboard';

  const { login, loginDemo, register } = useAuth();
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'CREATOR' | 'STUDENT'>('STUDENT');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState<'CREATOR' | 'STUDENT' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (isRegister) {
      if (!name.trim()) {
        setError('Please enter your name');
        setLoading(false);
        return;
      }
      const res = await register(name, email, password, role);
      if (!res.success) {
        setError(res.error || 'Failed to register');
        setLoading(false);
        return;
      }
    } else {
      const res = await login(email, password);
      if (!res.success) {
        setError(res.error || 'Failed to log in');
        setLoading(false);
        return;
      }
    }

    setLoading(false);
    router.push(nextUrl);
  };

  // Instant 1-Click Demo Login
  const handleInstantDemoLogin = async (demoRole: 'CREATOR' | 'STUDENT') => {
    setError(null);
    setDemoLoading(demoRole);
    try {
      const res = await loginDemo(demoRole);
      if (res.success) {
        router.push(nextUrl);
      } else {
        setError(res.error || 'Demo login failed');
        setDemoLoading(null);
      }
    } catch {
      setError('Network error during demo sign in');
      setDemoLoading(null);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 sm:p-8 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-sm">
      <div className="text-center mb-6">
        <div className="w-11 h-11 rounded-lg bg-slate-900 dark:bg-blue-600 mx-auto flex items-center justify-center text-white font-extrabold text-sm mb-3">
          GT
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {isRegister ? 'Create your GrandTest account' : 'Sign in to GrandTest'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
          Use your email or open a demo account below.
        </p>
      </div>

      {error && (
        <div className="mb-5 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Quick Demo Access */}
      <div className="mb-6 p-4 rounded-xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Quick Demo Access</span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-zinc-400 mb-3">
          Try the Educator or Student workspace with one click:
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={demoLoading !== null}
            onClick={() => handleInstantDemoLogin('CREATOR')}
            className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 hover:border-blue-500 text-left transition-colors cursor-pointer flex flex-col justify-between group disabled:opacity-50"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                Educator
              </span>
              {demoLoading === 'CREATOR' ? (
                <span className="animate-spin rounded-full h-3 w-3 border-2 border-blue-600 border-t-transparent" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
              )}
            </div>
            <span className="text-[10px] text-slate-500 dark:text-zinc-400 line-clamp-1">
              Upload & host tests
            </span>
          </button>

          <button
            type="button"
            disabled={demoLoading !== null}
            onClick={() => handleInstantDemoLogin('STUDENT')}
            className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 hover:border-blue-500 text-left transition-colors cursor-pointer flex flex-col justify-between group disabled:opacity-50"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                Student
              </span>
              {demoLoading === 'STUDENT' ? (
                <span className="animate-spin rounded-full h-3 w-3 border-2 border-blue-600 border-t-transparent" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
              )}
            </div>
            <span className="text-[10px] text-slate-500 dark:text-zinc-400 line-clamp-1">
              Attempt mocks & 1v1
            </span>
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="relative my-6 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200 dark:border-zinc-800" />
        </div>
        <span className="relative px-3 bg-white dark:bg-zinc-900 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          Or with email & password
        </span>
      </div>

      {/* Role Picker (if Register) */}
      {isRegister && (
        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            I am joining as:
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('STUDENT')}
              className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${role === 'STUDENT'
                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold ring-2 ring-indigo-500/20'
                : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300'
                }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span className="text-xs">Student</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('CREATOR')}
              className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${role === 'CREATOR'
                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold ring-2 ring-indigo-500/20'
                : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300'
                }`}
            >
              <User className="w-4 h-4" />
              <span className="text-xs">Educator / Creator</span>
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {isRegister && (
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Marie Curie"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            Password
          </label>
          <input
            type="password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>

        <button
          type="submit"
          disabled={loading || demoLoading !== null}
          className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/25 flex items-center justify-center gap-2 disabled:opacity-50 transition-all cursor-pointer mt-2"
        >
          {loading ? (
            <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
          ) : (
            <>
              <span>{isRegister ? 'Create Account' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Switch Mode */}
      <div className="mt-5 text-center text-xs text-zinc-500 dark:text-zinc-400">
        {isRegister ? 'Already registered?' : "Don't have an account?"}{' '}
        <button
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            setError(null);
          }}
          className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer ml-1"
        >
          {isRegister ? 'Sign In' : 'Create an Account'}
        </button>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <div className="flex-1 flex items-center justify-center py-16 px-4">
      <Suspense fallback={<div className="text-center text-sm text-zinc-400">Loading...</div>}>
        <AuthForm />
      </Suspense>
    </div>
  );
}
