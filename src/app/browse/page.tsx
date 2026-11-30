'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Users, Clock, Award, ArrowRight, Search } from 'lucide-react';

interface PublicTest {
  id: string;
  title: string;
  description: string | null;
  code: string;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  createdAt: string;
  creator: { name: string };
  _count: { questions: number; attempts: number };
}

export default function BrowseTestsPage() {
  const [tests, setTests] = useState<PublicTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchPublicTests() {
      try {
        const res = await fetch('/api/tests?scope=public');
        if (res.ok) {
          const data = await res.json();
          setTests(data.tests || []);
        }
      } catch (err) {
        console.error('Failed to load public tests:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchPublicTests();
  }, []);

  const filteredTests = tests.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.code.toLowerCase().includes(search.toLowerCase()) ||
      t.creator?.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            Browse Public Tests
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Explore live and practice MCQ assessments available for all students.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search test title or code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mb-3" />
          <p className="text-sm text-zinc-400">Loading tests...</p>
        </div>
      ) : filteredTests.length === 0 ? (
        <div className="py-16 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-8">
          <BookOpen className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No tests found</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mt-1 mb-6">
            There are currently no published public tests matching your search. Be the first to create one!
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-colors"
          >
            Create a Test
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTests.map((t) => (
            <div
              key={t.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-indigo-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                    {t.code}
                  </span>
                  <span className="text-xs text-zinc-400">by {t.creator?.name || 'Educator'}</span>
                </div>

                <h3 className="text-lg font-bold text-zinc-900 dark:text-white line-clamp-2 mb-2">
                  {t.title}
                </h3>
                {t.description && (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-4">
                    {t.description}
                  </p>
                )}

                <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-100 dark:border-zinc-800/80 mb-4 text-center">
                  <div>
                    <span className="text-xs text-zinc-400 block">Questions</span>
                    <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                      {t._count.questions}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-400 block">Duration</span>
                    <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                      {t.durationMinutes}m
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-400 block">Attempts</span>
                    <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                      {t._count.attempts}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/test/${t.code}`}
                  className="flex-1 py-2 px-3 text-center rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-600/20"
                >
                  Attempt Test
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={`/test/${t.code}/leaderboard`}
                  className="py-2 px-3 text-center rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold text-xs transition-colors"
                >
                  Leaderboard
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

