'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { ALL_EXAMS, EXAM_CATEGORIES } from '@/lib/examsData';
import { ExamEmblem } from '@/components/ExamEmblem';
import {
  ShieldCheck,
  Users,
  FileText,
  Swords,
  GraduationCap,
  CheckCircle2,
  XCircle,
  Trash2,
  PlusCircle,
  Search,
  Crown,
  ExternalLink,
  RefreshCw,
  Archive,
  Globe,
  Clock,
  Bot,
  Zap,
  BarChart3,
  BookOpen,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  LogOut,
  FileUp,
} from 'lucide-react';

interface OverviewStats {
  users: { total: number; admins: number; creators: number; students: number; premium: number };
  tests: { total: number; published: number; draft: number; archived: number };
  questions: { total: number; aiSolved: number };
  attempts: { total: number; submitted: number };
  compete: { qbankCount: number; totalMatches: number; completedMatches: number; botMatches: number };
  exams: { portalsCount: number; categoriesCount: number };
}

interface RecentTestItem {
  id: string;
  title: string;
  code: string;
  status: string;
  createdAt: string;
  creator: { name: string; email: string };
  _count: { questions: number; attempts: number };
}

interface RecentAttemptItem {
  id: string;
  score: number;
  isSubmitted: boolean;
  startTime: string;
  student: { name: string; email: string };
  test: { title: string; code: string };
}

interface AdminUserItem {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'CREATOR' | 'STUDENT';
  isPremium: boolean;
  competeWins: number;
  competeLosses: number;
  competeDraws: number;
  competePoints: number;
  createdAt: string;
  _count: { testsCreated: number; attempts: number };
}

interface AdminTestItem {
  id: string;
  title: string;
  code: string;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
  createdAt: string;
  creator: { id: string; name: string; email: string };
  _count: { questions: number; attempts: number };
}

interface CompeteQBankItem {
  id: string;
  goal: string;
  prof: string;
  difficulty: string;
  questionText: string;
  subject: string | null;
  topic: string | null;
  correctOption: string;
  explanation: string | null;
}

interface CompeteMatchItem {
  id: string;
  code: string;
  goal: string;
  profs: string;
  status: string;
  isFriendChallenge: boolean;
  player1Name: string;
  player1Score: number | null;
  player1TimeSec: number | null;
  player2Name: string | null;
  player2Score: number | null;
  player2TimeSec: number | null;
  isPlayer2Bot: boolean;
  winnerResult: string | null;
  createdAt: string;
}

type AdminTab = 'OVERVIEW' | 'USERS' | 'TESTS' | 'COMPETE' | 'EXAMS';

export default function AdminPanelPage() {
  const { user, loading: authLoading, loginDemo, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('OVERVIEW');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [signingInAdmin, setSigningInAdmin] = useState(false);

  // Overview state
  const [overview, setOverview] = useState<OverviewStats | null>(null);
  const [recentTests, setRecentTests] = useState<RecentTestItem[]>([]);
  const [recentAttempts, setRecentAttempts] = useState<RecentAttemptItem[]>([]);
  const [loadingOverview, setLoadingOverview] = useState(false);

  // Users state
  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('ALL');
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Tests state
  const [tests, setTests] = useState<AdminTestItem[]>([]);
  const [testSearch, setTestSearch] = useState('');
  const [testStatusFilter, setTestStatusFilter] = useState('ALL');
  const [loadingTests, setLoadingTests] = useState(false);

  // Compete QBank & Matches state
  const [qbank, setQbank] = useState<CompeteQBankItem[]>([]);
  const [matches, setMatches] = useState<CompeteMatchItem[]>([]);
  const [qbankSearch, setQbankSearch] = useState('');
  const [qbankGoalFilter, setQbankGoalFilter] = useState('ALL');
  const [showAddQForm, setShowAddQForm] = useState(false);
  const [loadingCompete, setLoadingCompete] = useState(false);

  // Add Compete Question Form
  const [newQGoal, setNewQGoal] = useState('MEDICAL_PG');
  const [newQProf, setNewQProf] = useState('ALL');
  const [newQDiff, setNewQDiff] = useState('MEDIUM');
  const [newQSubject, setNewQSubject] = useState('');
  const [newQTopic, setNewQTopic] = useState('');
  const [newQText, setNewQText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [newQCorrect, setNewQCorrect] = useState('A');
  const [newQExplanation, setNewQExplanation] = useState('');
  const [submittingQ, setSubmittingQ] = useState(false);

  // Exam Portals directory filter
  const [examSearch, setExamSearch] = useState('');
  const [examCatFilter, setExamCatFilter] = useState('ALL');

  const notify = (type: 'success' | 'error', text: string) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 4000);
  };

  const loadOverview = async () => {
    setLoadingOverview(true);
    try {
      const res = await fetch('/api/admin/overview');
      if (res.ok) {
        const data = await res.json();
        setOverview(data.stats);
        setRecentTests(data.recentTests || []);
        setRecentAttempts(data.recentAttempts || []);
      }
    } finally {
      setLoadingOverview(false);
    }
  };

  const loadUsers = async () => {
    setLoadingUsers(true);
    try {
      const params = new URLSearchParams({ role: userRoleFilter, q: userSearch });
      const res = await fetch(`/api/admin/users?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
      }
    } finally {
      setLoadingUsers(false);
    }
  };

  const loadTests = async () => {
    setLoadingTests(true);
    try {
      const params = new URLSearchParams({ status: testStatusFilter, q: testSearch });
      const res = await fetch(`/api/admin/tests?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setTests(data.tests || []);
      }
    } finally {
      setLoadingTests(false);
    }
  };

  const loadCompeteData = async () => {
    setLoadingCompete(true);
    try {
      const params = new URLSearchParams({ goal: qbankGoalFilter, q: qbankSearch });
      const [qRes, mRes] = await Promise.all([
        fetch(`/api/admin/compete-questions?${params.toString()}`),
        fetch('/api/admin/matches'),
      ]);
      if (qRes.ok) {
        const qData = await qRes.json();
        setQbank(qData.questions || []);
      }
      if (mRes.ok) {
        const mData = await mRes.json();
        setMatches(mData.matches || []);
      }
    } finally {
      setLoadingCompete(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      if (activeTab === 'OVERVIEW') loadOverview();
      if (activeTab === 'USERS') loadUsers();
      if (activeTab === 'TESTS') loadTests();
      if (activeTab === 'COMPETE') loadCompeteData();
    }
  }, [user, activeTab]);

  useEffect(() => {
    if (user?.role === 'ADMIN' && activeTab === 'USERS') {
      const t = setTimeout(loadUsers, 250);
      return () => clearTimeout(t);
    }
  }, [userSearch, userRoleFilter]);

  useEffect(() => {
    if (user?.role === 'ADMIN' && activeTab === 'TESTS') {
      const t = setTimeout(loadTests, 250);
      return () => clearTimeout(t);
    }
  }, [testSearch, testStatusFilter]);

  useEffect(() => {
    if (user?.role === 'ADMIN' && activeTab === 'COMPETE') {
      const t = setTimeout(loadCompeteData, 250);
      return () => clearTimeout(t);
    }
  }, [qbankSearch, qbankGoalFilter]);

  const handleUpdateUser = async (userId: string, payload: Record<string, unknown>) => {
    const res = await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, ...payload }),
    });
    const data = await res.json();
    if (res.ok) {
      notify('success', 'User updated successfully.');
      loadUsers();
      loadOverview();
    } else {
      notify('error', data.error || 'Failed to update user.');
    }
  };

  const handleDeleteUser = async (userId: string, name: string) => {
    if (!confirm(`Delete user "${name}" and all their tests/attempts?`)) return;
    const res = await fetch(`/api/admin/users?id=${encodeURIComponent(userId)}`, { method: 'DELETE' });
    const data = await res.json();
    if (res.ok) {
      notify('success', `Deleted user "${name}".`);
      loadUsers();
      loadOverview();
    } else {
      notify('error', data.error || 'Failed to delete user.');
    }
  };

  const handleUpdateTestStatus = async (testId: string, status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED') => {
    const res = await fetch('/api/admin/tests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ testId, status }),
    });
    const data = await res.json();
    if (res.ok) {
      notify('success', `Test status updated to ${status}.`);
      loadTests();
      loadOverview();
    } else {
      notify('error', data.error || 'Failed to update test.');
    }
  };

  const handleDeleteTest = async (testId: string, title: string) => {
    if (!confirm(`Permanently delete test "${title}" and all student attempts?`)) return;
    const res = await fetch(`/api/admin/tests?id=${encodeURIComponent(testId)}`, { method: 'DELETE' });
    const data = await res.json();
    if (res.ok) {
      notify('success', `Deleted test "${title}".`);
      loadTests();
      loadOverview();
    } else {
      notify('error', data.error || 'Failed to delete test.');
    }
  };

  const handleAddCompeteQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingQ(true);
    try {
      const options = [
        { key: 'A', text: optA.trim() },
        { key: 'B', text: optB.trim() },
        { key: 'C', text: optC.trim() },
        { key: 'D', text: optD.trim() },
      ].filter((o) => o.text.length > 0);

      const res = await fetch('/api/admin/compete-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: newQGoal,
          prof: newQProf,
          difficulty: newQDiff,
          subject: newQSubject,
          topic: newQTopic,
          questionText: newQText,
          options,
          correctOption: newQCorrect,
          explanation: newQExplanation,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        notify('success', 'Added new question to Compete 1v1 QBank.');
        setNewQText('');
        setOptA('');
        setOptB('');
        setOptC('');
        setOptD('');
        setNewQExplanation('');
        setShowAddQForm(false);
        loadCompeteData();
        loadOverview();
      } else {
        notify('error', data.error || 'Failed to add question.');
      }
    } finally {
      setSubmittingQ(false);
    }
  };

  const handleDeleteCompeteQ = async (id: string) => {
    if (!confirm('Remove this question from the Compete 1v1 QBank?')) return;
    const res = await fetch(`/api/admin/compete-questions?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      notify('success', 'Compete question deleted.');
      loadCompeteData();
      loadOverview();
    }
  };

  const handleDeleteMatch = async (id: string) => {
    const res = await fetch(`/api/admin/matches?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      notify('success', 'Match log removed.');
      loadCompeteData();
    }
  };

  const filteredExams = useMemo(() => {
    const q = examSearch.trim().toLowerCase();
    return ALL_EXAMS.filter((ex) => {
      const matchCat = examCatFilter === 'ALL' || ex.category === examCatFilter;
      const matchSearch =
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.shortName.toLowerCase().includes(q) ||
        ex.slug.toLowerCase().includes(q) ||
        ex.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [examSearch, examCatFilter]);

  const handleDemoAdminSignIn = async () => {
    setSigningInAdmin(true);
    try {
      await loginDemo('ADMIN');
    } finally {
      setSigningInAdmin(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex-1 flex items-center justify-center py-24">
        <div className="text-center space-y-3">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent" />
          <p className="text-sm text-zinc-400">Verifying admin session...</p>
        </div>
      </div>
    );
  }

  // Admin Access Gate
  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="flex-1 flex items-center justify-center py-16 px-4 bg-slate-50 dark:bg-zinc-950">
        <div className="max-w-md w-full p-8 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-sm text-center space-y-5">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              GrandTest Admin Console
            </h1>
            <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
              {user
                ? `You are currently signed in as ${user.name} (${user.role}). Administrator privileges are required to manage users, platform tests, and QBank data.`
                : 'Sign in with an Administrator account to access user management, test moderation, Compete QBank curation, and analytics.'}
            </p>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleDemoAdminSignIn}
              disabled={signingInAdmin}
              className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{signingInAdmin ? 'Signing in...' : 'Sign In as Demo Admin'}</span>
            </button>

            <Link
              href="/auth?mode=login"
              className="block w-full py-2.5 px-4 rounded-lg border border-slate-200 dark:border-zinc-700 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
            >
              Sign In with Email & Password
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const sidebarGroups: {
    heading: string;
    items: { id: AdminTab; label: string; description: string; icon: React.ReactNode; badge?: number }[];
  }[] = [
    {
      heading: 'Core Management',
      items: [
        {
          id: 'OVERVIEW',
          label: 'Overview',
          description: 'Platform KPIs, metrics & activity feed',
          icon: <BarChart3 className="w-4 h-4 shrink-0" />,
        },
        {
          id: 'USERS',
          label: 'Users & GT Pass',
          description: 'Manage roles, Pro passes & user accounts',
          icon: <Users className="w-4 h-4 shrink-0" />,
          badge: overview?.users.total,
        },
        {
          id: 'TESTS',
          label: 'Tests Moderation',
          description: 'Publish, draft, archive & moderate uploaded exams',
          icon: <FileText className="w-4 h-4 shrink-0" />,
          badge: overview?.tests.total,
        },
      ],
    },
    {
      heading: 'Arena & Catalog',
      items: [
        {
          id: 'COMPETE',
          label: 'Compete QBank & 1v1',
          description: 'Curate 1v1 questions & inspect battle logs',
          icon: <Swords className="w-4 h-4 shrink-0" />,
          badge: overview?.compete.qbankCount,
        },
        {
          id: 'EXAMS',
          label: 'Exam Portals',
          description: `Browse & manage all ${ALL_EXAMS.length} root-level exam hubs`,
          icon: <GraduationCap className="w-4 h-4 shrink-0" />,
          badge: ALL_EXAMS.length,
        },
      ],
    },
  ];

  const activeTabMeta =
    sidebarGroups.flatMap((g) => g.items).find((i) => i.id === activeTab) || sidebarGroups[0].items[0];

  const renderSidebarBody = (isMobile = false) => {
    const collapsed = !isMobile && sidebarCollapsed;
    return (
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div
          className={`h-16 px-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center ${
            collapsed ? 'justify-center' : 'justify-between'
          } shrink-0`}
        >
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-blue-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 dark:text-white truncate">Admin Console</div>
                <div className="text-[10px] font-medium text-slate-500 dark:text-zinc-400 truncate">
                  Platform Control
                </div>
              </div>
            </div>
          )}

          {isMobile ? (
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              aria-label="Close admin sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {sidebarGroups.map((group) => (
            <div key={group.heading} className="space-y-1">
              {!collapsed && (
                <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                  {group.heading}
                </div>
              )}
              {group.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={collapsed ? item.label : undefined}
                    onClick={() => {
                      setActiveTab(item.id);
                      if (isMobile) setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center ${
                      collapsed ? 'justify-center px-2' : 'justify-between px-3'
                    } py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/70 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.icon}
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </div>
                    {!collapsed && typeof item.badge === 'number' && (
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}

          {/* Quick Platform Shortcuts */}
          <div className="space-y-1 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            {!collapsed && (
              <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                Quick Links
              </div>
            )}
            {[
              { href: '/create', label: 'Upload Paper', icon: <FileUp className="w-4 h-4 shrink-0" /> },
              { href: '/browse', label: 'Public Tests', icon: <BookOpen className="w-4 h-4 shrink-0" /> },
              { href: '/compete', label: 'Live 1v1 Arena', icon: <Swords className="w-4 h-4 shrink-0" /> },
              { href: '/exams', label: 'Exams Directory', icon: <Globe className="w-4 h-4 shrink-0" /> },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                title={collapsed ? link.label : undefined}
                onClick={() => {
                  if (isMobile) setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
                } py-2 rounded-xl text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-900 dark:hover:text-white transition-colors`}
              >
                {link.icon}
                {!collapsed && <span className="truncate">{link.label}</span>}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Admin Account Footer */}
        <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 shrink-0">
          {collapsed ? (
            <button
              type="button"
              onClick={() => logout()}
              title="Sign Out"
              className="w-full p-2.5 rounded-xl flex items-center justify-center text-zinc-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          ) : (
            <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">{user.name}</div>
                <div className="text-[10px] text-zinc-500 truncate">{user.email}</div>
              </div>
              <button
                type="button"
                onClick={() => logout()}
                title="Sign Out"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-[calc(100vh-4rem)]">
      {/* Desktop Sticky Left Sidebar */}
      <aside
        className={`hidden lg:flex flex-col border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 sticky top-16 h-[calc(100vh-4rem)] shrink-0 transition-all duration-200 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 h-full z-10 shadow-2xl">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Workspace Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-5 sm:p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
              aria-label="Open admin sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center shrink-0">
              {activeTabMeta.icon}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-900 dark:text-white">
                {activeTabMeta.label}
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">{activeTabMeta.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/create"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Upload Paper</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                if (activeTab === 'OVERVIEW') loadOverview();
                if (activeTab === 'USERS') loadUsers();
                if (activeTab === 'TESTS') loadTests();
                if (activeTab === 'COMPETE') loadCompeteData();
              }}
              className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {statusMsg && (
          <div
            className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center gap-2 ${
              statusMsg.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                : 'bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
            }`}
          >
            {statusMsg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* ==================== TAB 1: OVERVIEW ==================== */}
        {activeTab === 'OVERVIEW' && (
          <div className="space-y-6">
            {loadingOverview && !overview ? (
              <div className="py-16 text-center text-sm text-zinc-400">Loading platform metrics...</div>
            ) : (
              overview && (
                <>
                  {/* 6 KPI Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-semibold">Total Registered Users</span>
                        <Users className="w-4 h-4 text-indigo-500" />
                      </div>
                      <div className="text-3xl font-black text-zinc-900 dark:text-white">{overview.users.total}</div>
                      <div className="flex flex-wrap gap-2 text-[11px] text-zinc-500">
                        <span>{overview.users.students} Students</span>
                        <span>•</span>
                        <span>{overview.users.creators} Creators</span>
                        <span>•</span>
                        <span className="text-amber-600 dark:text-amber-400 font-bold">
                          {overview.users.premium} GT Pass Pro
                        </span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-semibold">Assessment Tests</span>
                        <FileText className="w-4 h-4 text-emerald-500" />
                      </div>
                      <div className="text-3xl font-black text-zinc-900 dark:text-white">{overview.tests.total}</div>
                      <div className="flex flex-wrap gap-2 text-[11px] text-zinc-500">
                        <span className="text-emerald-600 font-bold">{overview.tests.published} Published</span>
                        <span>•</span>
                        <span>{overview.tests.draft} Draft</span>
                        <span>•</span>
                        <span>{overview.tests.archived} Archived</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-semibold">Total Questions & Keys</span>
                        <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="text-3xl font-black text-zinc-900 dark:text-white">{overview.questions.total}</div>
                      <div className="text-[11px] text-zinc-500">
                        <span className="text-violet-600 dark:text-violet-400 font-bold">
                          {overview.questions.aiSolved} AI-Solved
                        </span>{' '}
                        across uploaded PDF/DOCX papers
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-semibold">Student Test Attempts</span>
                        <BookOpen className="w-4 h-4 text-sky-500" />
                      </div>
                      <div className="text-3xl font-black text-zinc-900 dark:text-white">{overview.attempts.total}</div>
                      <div className="text-[11px] text-zinc-500">
                        <strong className="text-sky-600 dark:text-sky-400">{overview.attempts.submitted}</strong> submitted & ranked on leaderboards
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-semibold">Compete 1v1 Arena</span>
                        <Swords className="w-4 h-4 text-amber-500" />
                      </div>
                      <div className="text-3xl font-black text-zinc-900 dark:text-white">{overview.compete.totalMatches}</div>
                      <div className="flex flex-wrap gap-2 text-[11px] text-zinc-500">
                        <span>{overview.compete.qbankCount} QBank Items</span>
                        <span>•</span>
                        <span>{overview.compete.completedMatches} Completed</span>
                        <span>•</span>
                        <span>{overview.compete.botMatches} Practice Bot</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-semibold">Exam Hub Portals</span>
                        <GraduationCap className="w-4 h-4 text-rose-500" />
                      </div>
                      <div className="text-3xl font-black text-zinc-900 dark:text-white">{overview.exams.portalsCount}</div>
                      <div className="text-[11px] text-zinc-500">
                        Static SSG portals across <strong>{overview.exams.categoriesCount}</strong> exam sectors
                      </div>
                    </div>
                  </div>

                  {/* Recent Tests & Attempts */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-zinc-900 dark:text-white">Latest Created Tests</h2>
                        <button
                          type="button"
                          onClick={() => setActiveTab('TESTS')}
                          className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
                        >
                          Manage all →
                        </button>
                      </div>
                      <div className="space-y-2.5">
                        {recentTests.length === 0 ? (
                          <p className="text-xs text-zinc-400 py-4 text-center">No tests created yet.</p>
                        ) : (
                          recentTests.map((t) => (
                            <div
                              key={t.id}
                              className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                                  {t.title}
                                </div>
                                <div className="text-[11px] text-zinc-500 truncate">
                                  <span className="font-mono">{t.code}</span> • {t.creator.name} • {t._count.questions} Qs • {t._count.attempts} attempts
                                </div>
                              </div>
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                                  t.status === 'PUBLISHED'
                                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                    : t.status === 'ARCHIVED'
                                    ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                                    : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                                }`}
                              >
                                {t.status}
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
                      <h2 className="text-sm font-bold text-zinc-900 dark:text-white">Recent Student Attempts</h2>
                      <div className="space-y-2.5">
                        {recentAttempts.length === 0 ? (
                          <p className="text-xs text-zinc-400 py-4 text-center">No student attempts recorded yet.</p>
                        ) : (
                          recentAttempts.map((a) => (
                            <div
                              key={a.id}
                              className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                                  {a.student.name} → {a.test.title}
                                </div>
                                <div className="text-[11px] text-zinc-500">
                                  Code: <span className="font-mono">{a.test.code}</span> • Score: <strong>{a.score}</strong>
                                </div>
                              </div>
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                                  a.isSubmitted
                                    ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
                                    : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                                }`}
                              >
                                {a.isSubmitted ? 'SUBMITTED' : 'IN PROGRESS'}
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )
            )}
          </div>
        )}

        {/* ==================== TAB 2: USERS & GT PASS ==================== */}
        {activeTab === 'USERS' && (
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                />
              </div>
              <div className="flex items-center gap-2">
                {['ALL', 'ADMIN', 'CREATOR', 'STUDENT'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setUserRoleFilter(r)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      userRoleFilter === r
                        ? 'bg-indigo-600 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 uppercase text-[10px]">
                    <th className="py-3 px-3">User</th>
                    <th className="py-3 px-3">Role</th>
                    <th className="py-3 px-3">GT Pass Pro</th>
                    <th className="py-3 px-3">Activity</th>
                    <th className="py-3 px-3">Compete Stats</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {loadingUsers ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-zinc-400">
                        Loading users...
                      </td>
                    </tr>
                  ) : users.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-zinc-400">
                        No users match your filter.
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u.id} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30">
                        <td className="py-3 px-3">
                          <div className="font-bold text-zinc-900 dark:text-white">{u.name}</div>
                          <div className="text-[11px] text-zinc-500">{u.email}</div>
                        </td>
                        <td className="py-3 px-3">
                          <select
                            value={u.role}
                            disabled={u.id === user.id}
                            onChange={(e) => handleUpdateUser(u.id, { role: e.target.value })}
                            className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 font-semibold text-xs disabled:opacity-60"
                          >
                            <option value="STUDENT">STUDENT</option>
                            <option value="CREATOR">CREATOR</option>
                            <option value="ADMIN">ADMIN</option>
                          </select>
                        </td>
                        <td className="py-3 px-3">
                          <button
                            type="button"
                            onClick={() => handleUpdateUser(u.id, { isPremium: !u.isPremium })}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                              u.isPremium
                                ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border border-zinc-200 dark:border-zinc-700'
                            }`}
                          >
                            <Crown className="w-3 h-3" />
                            <span>{u.isPremium ? 'Pass Pro' : 'Free'}</span>
                          </button>
                        </td>
                        <td className="py-3 px-3 text-zinc-600 dark:text-zinc-400">
                          {u._count.testsCreated} tests • {u._count.attempts} attempts
                        </td>
                        <td className="py-3 px-3">
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                            {u.competePoints} pts
                          </span>{' '}
                          <span className="text-zinc-400">
                            ({u.competeWins}W-{u.competeLosses}L-{u.competeDraws}D)
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {u.competePoints > 0 && (
                              <button
                                type="button"
                                onClick={() => handleUpdateUser(u.id, { resetCompetePoints: true })}
                                className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[10px] font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                              >
                                Reset Pts
                              </button>
                            )}
                            {u.id !== user.id && (
                              <button
                                type="button"
                                onClick={() => handleDeleteUser(u.id, u.name)}
                                title="Delete User"
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: TESTS MODERATION ==================== */}
        {activeTab === 'TESTS' && (
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search tests by title, code, or creator..."
                  value={testSearch}
                  onChange={(e) => setTestSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                />
              </div>
              <div className="flex items-center gap-2">
                {['ALL', 'PUBLISHED', 'DRAFT', 'ARCHIVED'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setTestStatusFilter(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      testStatusFilter === s
                        ? 'bg-indigo-600 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 uppercase text-[10px]">
                    <th className="py-3 px-3">Test & Code</th>
                    <th className="py-3 px-3">Creator</th>
                    <th className="py-3 px-3">Specs</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {loadingTests ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-zinc-400">
                        Loading tests...
                      </td>
                    </tr>
                  ) : tests.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-zinc-400">
                        No tests found.
                      </td>
                    </tr>
                  ) : (
                    tests.map((t) => (
                      <tr key={t.id} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30">
                        <td className="py-3 px-3">
                          <div className="font-bold text-zinc-900 dark:text-white">{t.title}</div>
                          <div className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                            {t.code} • {t._count.questions} Qs • {t._count.attempts} attempts
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-semibold text-zinc-800 dark:text-zinc-200">{t.creator.name}</div>
                          <div className="text-[11px] text-zinc-500">{t.creator.email}</div>
                        </td>
                        <td className="py-3 px-3 text-zinc-500">
                          {t.durationMinutes}m • +{t.positiveMark}/−{t.negativeMark}
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                              t.status === 'PUBLISHED'
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : t.status === 'ARCHIVED'
                                ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                            }`}
                          >
                            {t.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {t.status !== 'PUBLISHED' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateTestStatus(t.id, 'PUBLISHED')}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer"
                              >
                                Publish
                              </button>
                            )}
                            {t.status === 'PUBLISHED' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateTestStatus(t.id, 'DRAFT')}
                                className="px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[11px] font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                              >
                                Unpublish
                              </button>
                            )}
                            {t.status !== 'ARCHIVED' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateTestStatus(t.id, 'ARCHIVED')}
                                title="Archive Test"
                                className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                              >
                                <Archive className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <Link
                              href={`/test/${t.code}/leaderboard`}
                              title="View Leaderboard"
                              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-indigo-600"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDeleteTest(t.id, t.title)}
                              title="Delete Test"
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: COMPETE QBANK & 1v1 MATCHES ==================== */}
        {activeTab === 'COMPETE' && (
          <div className="space-y-6">
            {/* QBank Manager */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div>
                  <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                    Compete 1v1 Question Bank ({qbank.length})
                  </h2>
                  <p className="text-xs text-zinc-500">
                    Manage high-yield questions served in 1v1 Compete battles across Medical PG, MBBS 1st Prof, and FMGE.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddQForm((p) => !p)}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer shrink-0"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>{showAddQForm ? 'Cancel' : 'Add 1v1 Question'}</span>
                </button>
              </div>

              {/* Add Question Composer */}
              {showAddQForm && (
                <form
                  onSubmit={handleAddCompeteQuestion}
                  className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-500 mb-1">Goal</label>
                      <select
                        value={newQGoal}
                        onChange={(e) => setNewQGoal(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                      >
                        <option value="MEDICAL_PG">Medical PG</option>
                        <option value="MBBS_1ST_PROF">MBBS 1st Prof</option>
                        <option value="FMGE">FMGE</option>
                        <option value="ALL">ALL Goals</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-500 mb-1">Prof</label>
                      <select
                        value={newQProf}
                        onChange={(e) => setNewQProf(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                      >
                        <option value="ALL">ALL</option>
                        <option value="1st Prof">1st Prof</option>
                        <option value="2nd Prof">2nd Prof</option>
                        <option value="3rd Prof">3rd Prof</option>
                        <option value="Final Prof">Final Prof</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-500 mb-1">Difficulty</label>
                      <select
                        value={newQDiff}
                        onChange={(e) => setNewQDiff(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                      >
                        <option value="EASY">EASY</option>
                        <option value="MEDIUM">MEDIUM</option>
                        <option value="HARD">HARD</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-500 mb-1">Correct Key</label>
                      <select
                        value={newQCorrect}
                        onChange={(e) => setNewQCorrect(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-bold"
                      >
                        <option value="A">Option A</option>
                        <option value="B">Option B</option>
                        <option value="C">Option C</option>
                        <option value="D">Option D</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Subject (e.g. Anatomy, Pathology)"
                      value={newQSubject}
                      onChange={(e) => setNewQSubject(e.target.value)}
                      className="px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      type="text"
                      placeholder="Topic (e.g. Brachial Plexus)"
                      value={newQTopic}
                      onChange={(e) => setNewQTopic(e.target.value)}
                      className="px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                  </div>

                  <textarea
                    required
                    rows={3}
                    placeholder="Enter question stem..."
                    value={newQText}
                    onChange={(e) => setNewQText(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      required
                      type="text"
                      placeholder="Option A"
                      value={optA}
                      onChange={(e) => setOptA(e.target.value)}
                      className="px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Option B"
                      value={optB}
                      onChange={(e) => setOptB(e.target.value)}
                      className="px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Option C"
                      value={optC}
                      onChange={(e) => setOptC(e.target.value)}
                      className="px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Option D"
                      value={optD}
                      onChange={(e) => setOptD(e.target.value)}
                      className="px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Explanation / High-yield pearl..."
                    value={newQExplanation}
                    onChange={(e) => setNewQExplanation(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />

                  <button
                    type="submit"
                    disabled={submittingQ}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer disabled:opacity-50"
                  >
                    {submittingQ ? 'Saving...' : 'Save to Compete QBank'}
                  </button>
                </form>
              )}

              {/* Filters */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search Compete QBank..."
                    value={qbankSearch}
                    onChange={(e) => setQbankSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['ALL', 'MEDICAL_PG', 'MBBS_1ST_PROF', 'FMGE'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setQbankGoalFilter(g)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        qbankGoalFilter === g
                          ? 'bg-indigo-600 text-white'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* QBank List */}
              <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                {loadingCompete && qbank.length === 0 ? (
                  <p className="text-center text-xs text-zinc-400 py-6">Loading QBank...</p>
                ) : (
                  qbank.map((q) => (
                    <div
                      key={q.id}
                      className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                          <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                            {q.goal}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                            {q.prof}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded ${
                              q.difficulty === 'EASY'
                                ? 'bg-emerald-100 text-emerald-700'
                                : q.difficulty === 'HARD'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {q.difficulty}
                          </span>
                          {q.subject && <span className="text-zinc-500">• {q.subject}</span>}
                          <span className="text-emerald-600 dark:text-emerald-400">• Ans: {q.correctOption}</span>
                        </div>
                        <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed">{q.questionText}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteCompeteQ(q.id)}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 cursor-pointer shrink-0"
                        title="Delete Question"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recent 1v1 Matches */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                Recent Compete 1v1 Match Logs ({matches.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 uppercase text-[10px]">
                      <th className="py-2.5 px-3">Code / Goal</th>
                      <th className="py-2.5 px-3">Player 1</th>
                      <th className="py-2.5 px-3">Player 2</th>
                      <th className="py-2.5 px-3">Outcome</th>
                      <th className="py-2.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {matches.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-zinc-400">
                          No Compete 1v1 matches played yet.
                        </td>
                      </tr>
                    ) : (
                      matches.map((m) => (
                        <tr key={m.id}>
                          <td className="py-2.5 px-3">
                            <div className="font-mono font-bold text-indigo-600">{m.code}</div>
                            <div className="text-[10px] text-zinc-500">
                              {m.goal} • {m.status}
                            </div>
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="font-semibold">{m.player1Name}</div>
                            <div className="text-[11px] text-zinc-500">
                              Score: {m.player1Score ?? '-'} ({m.player1TimeSec ?? '-'}s)
                            </div>
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="font-semibold flex items-center gap-1">
                              <span>{m.player2Name || 'Waiting...'}</span>
                              {m.isPlayer2Bot && <Bot className="w-3.5 h-3.5 text-amber-500" />}
                            </div>
                            <div className="text-[11px] text-zinc-500">
                              Score: {m.player2Score ?? '-'} ({m.player2TimeSec ?? '-'}s)
                            </div>
                          </td>
                          <td className="py-2.5 px-3 font-bold text-zinc-700 dark:text-zinc-300">
                            {m.winnerResult || m.status}
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteMatch(m.id)}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 5: EXAM PORTALS CATALOG ==================== */}
        {activeTab === 'EXAMS' && (
          <div className="bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter exam hubs by name, slug, or stream..."
                  value={examSearch}
                  onChange={(e) => setExamSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800"
                />
              </div>
              <select
                value={examCatFilter}
                onChange={(e) => setExamCatFilter(e.target.value)}
                className="px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 font-semibold"
              >
                {EXAM_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-xs text-slate-500">
              Showing {Math.min(filteredExams.length, 60)} of {filteredExams.length} exam portals
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredExams.slice(0, 60).map((ex) => (
                <div
                  key={ex.slug}
                  className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-800/30 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ExamEmblem shortName={ex.shortName} category={ex.category} size="md" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{ex.shortName}</div>
                      <div className="text-[10px] font-mono text-slate-500 truncate">/{ex.slug}</div>
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400 truncate">
                        {ex.specs.markingScheme}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Link
                      href={`/create?exam=${ex.slug}`}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[11px] font-bold"
                    >
                      Host
                    </Link>
                    <Link
                      href={`/${ex.slug}`}
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 text-slate-500 hover:text-blue-600"
                      title={`Open /${ex.slug}`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
