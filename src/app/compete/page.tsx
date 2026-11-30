'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import { useAuth } from '@/context/AuthContext';
import {
  Swords,
  Timer,
  Trophy,
  Users,
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Share2,
  Copy,
  Check,
  ShieldAlert,
  Flame,
  Award,
  BookOpen,
  Zap,
} from 'lucide-react';

interface QuestionOption {
  key: string;
  text: string;
}

interface CompeteQuestion {
  id: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  goal: string;
  prof: string;
  subject: string;
  topic?: string;
  questionText: string;
  imageUrl?: string | null;
  options: QuestionOption[];
  correctOption?: string;
  explanation?: string;
}

interface SolutionItem {
  id: string;
  difficulty: string;
  subject: string;
  topic?: string;
  questionText: string;
  imageUrl?: string | null;
  options: QuestionOption[];
  correctOption: string;
  explanation: string;
  mySelectedKey: string | null;
  myTimeSeconds: number;
  opponentSelectedKey: string | null;
}

function CompeteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const challengeParam = searchParams.get('challenge');
  const { user } = useAuth();

  // Mode & Configuration State
  const [goal, setGoal] = useState<'MEDICAL_PG' | 'MBBS_1ST_PROF' | 'FMGE'>('MEDICAL_PG');
  const [selectedProfs, setSelectedProfs] = useState<string[]>(['ALL']);
  const [friendCodeInput, setFriendCodeInput] = useState(challengeParam || '');

  // Daily Status State
  const [dailyGamesUsed, setDailyGamesUsed] = useState(0);
  const [isPremium, setIsPremium] = useState(false);
  const [userStats, setUserStats] = useState({ wins: 0, losses: 0, draws: 0, points: 0 });

  // Matchmaking State: 'LOBBY' | 'SEARCHING' | 'MATCH_FOUND' | 'BATTLE' | 'RESULT'
  const [stage, setStage] = useState<'LOBBY' | 'SEARCHING' | 'MATCH_FOUND' | 'BATTLE' | 'RESULT'>('LOBBY');
  const [matchId, setMatchId] = useState<string | null>(null);
  const [matchCode, setMatchCode] = useState<string | null>(null);
  const [opponent, setOpponent] = useState<{ name: string; avatar: string; prof?: string } | null>(null);
  const [matchFoundCountdown, setMatchFoundCountdown] = useState(3);

  // Battle State
  const [questions, setQuestions] = useState<CompeteQuestion[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, { key: string | null; timeSec: number }>>({});
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [isRevealingAnswer, setIsRevealingAnswer] = useState(false);
  const [qStartTime, setQStartTime] = useState<number>(Date.now());

  // Result State
  const [resultData, setResultData] = useState<{
    result: 'WIN' | 'LOSS' | 'DRAW' | 'UNCONTESTED';
    pointsEarned: number;
    myStats: { score: number; totalTimeSeconds: number; correctCount: number; wrongCount: number };
    opponentStats: { name: string; avatar: string; score: number; totalTimeSeconds: number; correctCount?: number; wrongCount?: number };
    tieBreakerUsed: boolean;
    solutions: SolutionItem[];
  } | null>(null);

  // Leaderboard Modal State
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  // Challenge Modal State
  const [createdChallenge, setCreatedChallenge] = useState<{ code: string; url: string } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch Daily Status on mount
  useEffect(() => {
    fetchDailyStatus();
  }, [user]);

  // Handle challenge code from query parameter on mount
  useEffect(() => {
    if (challengeParam && stage === 'LOBBY') {
      setFriendCodeInput(challengeParam.toUpperCase());
    }
  }, [challengeParam, stage]);

  const fetchDailyStatus = async () => {
    try {
      const res = await fetch('/api/compete/daily-status');
      if (res.ok) {
        const data = await res.json();
        setDailyGamesUsed(data.gamesPlayedToday || 0);
        setIsPremium(data.isPremium || false);
        if (data.userStats) setUserStats(data.userStats);
      }
    } catch (e) {
      console.error('Failed to load compete status', e);
    }
  };

  const fetchLeaderboard = async (g: string) => {
    try {
      const res = await fetch(`/api/compete/leaderboard?goal=${g}`);
      if (res.ok) {
        const data = await res.json();
        setLeaderboard(data.leaderboard || []);
      }
    } catch (e) {
      console.error('Failed to load leaderboard', e);
    }
  };

  // Timer Countdown in Battle Arena
  useEffect(() => {
    if (stage !== 'BATTLE' || isRevealingAnswer) return;

    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTimeExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [stage, currentQIndex, isRevealingAnswer]);

  // Handle Answer Selection
  const handleSelectOption = (key: string) => {
    if (isRevealingAnswer) return;
    const timeTaken = Math.max(1, Math.min(60, Math.round((Date.now() - qStartTime) / 1000)));
    const currentQ = questions[currentQIndex];

    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: { key, timeSec: timeTaken },
    }));

    setIsRevealingAnswer(true);

    // After brief reveal (1.6s), advance to next question or submit match
    setTimeout(() => {
      advanceOrSubmit(key, timeTaken);
    }, 1600);
  };

  const handleTimeExpire = () => {
    if (isRevealingAnswer) return;
    const currentQ = questions[currentQIndex];
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: { key: null, timeSec: 60 },
    }));
    setIsRevealingAnswer(true);

    setTimeout(() => {
      advanceOrSubmit(null, 60);
    }, 1600);
  };

  const advanceOrSubmit = (key: string | null, timeSec: number) => {
    if (currentQIndex + 1 < questions.length) {
      setCurrentQIndex((prev) => prev + 1);
      setTimerSeconds(60);
      setIsRevealingAnswer(false);
      setQStartTime(Date.now());
    } else {
      // Final question answered: submit match answers!
      const currentQ = questions[currentQIndex];
      const updatedAnswers = {
        ...selectedAnswers,
        [currentQ.id]: { key, timeSec },
      };
      submitMatch(updatedAnswers);
    }
  };

  const submitMatch = async (finalAnswers: Record<string, { key: string | null; timeSec: number }>) => {
    if (!matchId) return;
    setLoading(true);

    try {
      const payloadAnswers = questions.map((q) => {
        const record = finalAnswers[q.id];
        return {
          questionId: q.id,
          selectedKey: record ? record.key : null,
          timeSeconds: record ? record.timeSec : 60,
        };
      });

      const res = await fetch(`/api/compete/match/${matchId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: payloadAnswers }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit match');

      setResultData(data);
      setStage('RESULT');
      fetchDailyStatus();

      if (data.result === 'WIN') {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
        });
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error recording battle outcome');
    } finally {
      setLoading(false);
    }
  };

  // Matchmaking: Find My Match
  const startMatchmaking = async () => {
    setErrorMsg(null);
    setLoading(true);
    setStage('SEARCHING');

    try {
      const res = await fetch('/api/compete/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'FIND_MATCH',
          goal,
          profs: selectedProfs,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStage('LOBBY');
        throw new Error(data.message || data.error || 'Matchmaking failed');
      }

      setMatchId(data.matchId);
      setMatchCode(data.code);

      // Simulate match search radar (2.5 seconds), then reveal opponent card
      setTimeout(async () => {
        // Fetch match questions
        const matchDetailsRes = await fetch(`/api/compete/match/${data.matchId}`);
        const matchData = await matchDetailsRes.json();

        setOpponent({
          name: matchData.match.opponentName,
          avatar: matchData.match.opponentAvatar,
          prof: matchData.match.profs,
        });

        setQuestions(matchData.match.questions);
        setStage('MATCH_FOUND');

        // Countdown 3, 2, 1 before battle
        let count = 3;
        setMatchFoundCountdown(3);
        const cdInterval = setInterval(() => {
          count -= 1;
          setMatchFoundCountdown(count);
          if (count <= 0) {
            clearInterval(cdInterval);
            setStage('BATTLE');
            setCurrentQIndex(0);
            setTimerSeconds(60);
            setIsRevealingAnswer(false);
            setQStartTime(Date.now());
          }
        }, 1000);
      }, 2500);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to find match');
      setStage('LOBBY');
    } finally {
      setLoading(false);
    }
  };

  // Matchmaking: Challenge a Friend
  const handleCreateChallenge = async () => {
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch('/api/compete/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'CREATE_CHALLENGE',
          goal,
          profs: selectedProfs,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || 'Failed to create challenge');

      setMatchId(data.matchId);
      setMatchCode(data.code);
      setCreatedChallenge({
        code: data.code,
        url: `${window.location.origin}/compete?challenge=${data.code}`,
      });
      fetchDailyStatus();
    } catch (err: any) {
      setErrorMsg(err.message || 'Error creating challenge');
    } finally {
      setLoading(false);
    }
  };

  // Join a Friend's Challenge Code
  const handleJoinChallenge = async () => {
    if (!friendCodeInput.trim()) return;
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch('/api/compete/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'JOIN_CHALLENGE',
          challengeCode: friendCodeInput.trim().toUpperCase(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || 'Failed to join challenge');

      setMatchId(data.matchId);
      setMatchCode(data.code);

      // Fetch match questions & opponent
      const matchDetailsRes = await fetch(`/api/compete/match/${data.matchId}`);
      const matchData = await matchDetailsRes.json();

      setOpponent({
        name: matchData.match.opponentName,
        avatar: matchData.match.opponentAvatar,
        prof: matchData.match.profs,
      });

      setQuestions(matchData.match.questions);
      setStage('MATCH_FOUND');

      let count = 3;
      setMatchFoundCountdown(3);
      const cdInterval = setInterval(() => {
        count -= 1;
        setMatchFoundCountdown(count);
        if (count <= 0) {
          clearInterval(cdInterval);
          setStage('BATTLE');
          setCurrentQIndex(0);
          setTimerSeconds(60);
          setIsRevealingAnswer(false);
          setQStartTime(Date.now());
        }
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Could not join challenge');
    } finally {
      setLoading(false);
    }
  };

  // Restart to Lobby
  const returnToLobby = () => {
    setStage('LOBBY');
    setMatchId(null);
    setMatchCode(null);
    setOpponent(null);
    setSelectedAnswers({});
    setResultData(null);
    setCreatedChallenge(null);
    setErrorMsg(null);
    fetchDailyStatus();
  };

  return (
    <div className="flex-1 flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-full py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full flex-1 flex flex-col">
        {/* Error Notification */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 flex items-start gap-3 text-sm text-red-600 dark:text-red-400">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-bold block">Notice</span>
              <span>{errorMsg}</span>
            </div>
            <button onClick={() => setErrorMsg(null)} className="text-zinc-400 hover:text-zinc-600">
              ✕
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STAGE 1: LOBBY SCREEN                                                     */}
        {/* ========================================================================= */}
        {stage === 'LOBBY' && (
          <div className="space-y-6">
            {/* Hero Header */}
            <div className="text-center relative py-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400 border border-amber-300 dark:border-amber-700/60 mb-4 shadow-sm">
                <Swords className="w-3.5 h-3.5" />
                Live 1-on-1 Medical Quiz
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
                Compete <span className="text-amber-500">Battle</span>
              </h1>
              <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
                Two students answer the same 5 high-yield questions, 60 seconds each. Highest score wins points on the weekly leaderboard!
              </p>

              {/* Daily Limit Badge */}
              <div className="mt-4 inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm text-xs">
                <div className="flex items-center gap-1.5 font-semibold">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>
                    {isPremium ? (
                      <span className="text-emerald-600 dark:text-emerald-400">Unlimited Matches (Premium Active)</span>
                    ) : (
                      <span>
                        Daily Free Games: <strong className="text-indigo-600 dark:text-indigo-400">{Math.max(0, 3 - dailyGamesUsed)} / 3 Left</strong>
                      </span>
                    )}
                  </span>
                </div>
                <span className="text-zinc-300 dark:text-zinc-700">•</span>
                <span className="text-zinc-500">Resets midnight IST</span>
              </div>
            </div>

            {/* Goal Selector */}
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                1. Select Academic Goal & Marking Scheme
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Medical PG */}
                <button
                  type="button"
                  onClick={() => {
                    setGoal('MEDICAL_PG');
                    setSelectedProfs(['ALL']);
                  }}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    goal === 'MEDICAL_PG'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
                  }`}
                >
                  <div className="font-bold text-sm text-zinc-900 dark:text-white flex items-center justify-between">
                    <span>Medical PG</span>
                    {goal === 'MEDICAL_PG' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">NEET-PG / INI-CET standard</p>
                  <span className="inline-block mt-2 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    +4 Correct • −1 Wrong
                  </span>
                </button>

                {/* MBBS 1st Prof */}
                <button
                  type="button"
                  onClick={() => {
                    setGoal('MBBS_1ST_PROF');
                    setSelectedProfs(['1st Prof']);
                  }}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    goal === 'MBBS_1ST_PROF'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
                  }`}
                >
                  <div className="font-bold text-sm text-zinc-900 dark:text-white flex items-center justify-between">
                    <span>MBBS 1st Prof</span>
                    {goal === 'MBBS_1ST_PROF' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">Anatomy, Physio, Biochem</p>
                  <span className="inline-block mt-2 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    +4 Correct • −1 Wrong
                  </span>
                </button>

                {/* FMGE */}
                <button
                  type="button"
                  onClick={() => {
                    setGoal('FMGE');
                    setSelectedProfs(['ALL']);
                  }}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    goal === 'FMGE'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
                  }`}
                >
                  <div className="font-bold text-sm text-zinc-900 dark:text-white flex items-center justify-between">
                    <span>FMGE</span>
                    {goal === 'FMGE' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">No negative marking</p>
                  <span className="inline-block mt-2 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    +1 Correct • 0 Wrong
                  </span>
                </button>
              </div>

              {/* Prof Filters */}
              <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-2">
                  Question Coverage (Profs):
                </label>
                <div className="flex flex-wrap gap-2">
                  {goal === 'MBBS_1ST_PROF' ? (
                    <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      1st Prof (Locked for MBBS 1st Prof goal)
                    </span>
                  ) : (
                    ['ALL', '1st Prof', '2nd Prof', '3rd Prof', 'Final Prof'].map((p) => {
                      const active = selectedProfs.includes(p);
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => {
                            if (p === 'ALL') setSelectedProfs(['ALL']);
                            else {
                              const withoutAll = selectedProfs.filter((x) => x !== 'ALL');
                              if (active) {
                                const next = withoutAll.filter((x) => x !== p);
                                setSelectedProfs(next.length ? next : ['ALL']);
                              } else {
                                setSelectedProfs([...withoutAll, p]);
                              }
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300'
                          }`}
                        >
                          {p === 'ALL' ? 'All Profs' : p}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Action Cards: Find My Match & Challenge a Friend */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Find Match Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900 to-indigo-950 text-white shadow-lg border border-indigo-800 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                    <Swords className="w-5 h-5 text-indigo-300" />
                  </div>
                  <h3 className="text-lg font-bold">Random Opponent</h3>
                  <p className="text-xs text-indigo-200/80 mt-1">
                    Get matched with another student on {goal.replace('_', ' ')} within 5–10 seconds.
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={startMatchmaking}
                    disabled={loading || (!isPremium && dailyGamesUsed >= 3)}
                    className="w-full py-3.5 px-4 rounded-xl bg-white text-indigo-900 hover:bg-zinc-100 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>⚡ Find My Match</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Challenge a Friend Card */}
              <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center mb-4">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Challenge a Friend</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Create a direct 1-on-1 challenge link and share it on WhatsApp. Link active for 5 minutes!
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={handleCreateChallenge}
                    disabled={loading || (!isPremium && dailyGamesUsed >= 3)}
                    className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Create Friend Challenge Link</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Enter 6-char code (e.g. CMP7X9)"
                      value={friendCodeInput}
                      onChange={(e) => setFriendCodeInput(e.target.value.toUpperCase())}
                      className="flex-1 px-3 py-2 text-xs font-mono uppercase rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleJoinChallenge}
                      disabled={!friendCodeInput.trim() || loading}
                      className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs hover:opacity-90 disabled:opacity-40 transition-all cursor-pointer"
                    >
                      Join
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Created Challenge Popup Modal */}
            {createdChallenge && (
              <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5" /> Challenge Ready (Expires in 5 minutes)
                  </span>
                  <button onClick={() => setCreatedChallenge(null)} className="text-xs text-zinc-400 hover:text-zinc-600">
                    ✕
                  </button>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-3">
                  Share this link or code with your friend. As soon as they tap Accept, your battle begins!
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <div className="flex-1 w-full px-3 py-2 text-xs font-mono bg-white dark:bg-zinc-900 rounded-xl border border-amber-200 dark:border-amber-800 select-all truncate">
                    {createdChallenge.url}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(createdChallenge.url);
                      setCopiedLink(true);
                      setTimeout(() => setCopiedLink(false), 2000);
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Quick Stats & Leaderboard Button */}
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block">Total Wins</span>
                  <span className="text-lg font-black text-emerald-600">{userStats.wins}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block">Compete Points</span>
                  <span className="text-lg font-black text-amber-500">{userStats.points} pts</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block">Record (W / L / D)</span>
                  <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    {userStats.wins}W • {userStats.losses}L • {userStats.draws}D
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  fetchLeaderboard(goal);
                  setShowLeaderboard(true);
                }}
                className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-bold text-xs text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                <span>View Weekly Leaderboard</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STAGE 2: SEARCHING RADAR OVERLAY                                          */}
        {/* ========================================================================= */}
        {stage === 'SEARCHING' && (
          <div className="my-auto py-16 text-center space-y-6">
            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping" />
              <span className="absolute inset-2 rounded-full bg-indigo-500/30 animate-pulse" />
              <div className="relative w-20 h-20 rounded-full bg-indigo-600 text-white flex items-center justify-center text-3xl shadow-xl shadow-indigo-500/30">
                <Swords className="w-8 h-8 animate-bounce" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-zinc-900 dark:text-white">Finding Your Opponent...</h2>
              <p className="text-sm text-zinc-500 mt-1">
                Searching active medical students on <strong>{goal.replace('_', ' ')}</strong>
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
              <Timer className="w-3.5 h-3.5 animate-spin" />
              <span>Matching in under 10 seconds</span>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STAGE 3: MATCH FOUND SCREEN (3-2-1 Countdown)                             */}
        {/* ========================================================================= */}
        {stage === 'MATCH_FOUND' && opponent && (
          <div className="my-auto py-12 text-center space-y-8">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              ✓ Match Found!
            </div>

            {/* Players Faceoff */}
            <div className="flex items-center justify-center gap-4 sm:gap-12">
              {/* Player 1 (You) */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-4xl shadow-lg ring-4 ring-indigo-500/20">
                  🧑‍⚕️
                </div>
                <span className="mt-3 font-bold text-sm text-zinc-900 dark:text-white">You</span>
                <span className="text-xs text-zinc-400">{goal.replace('_', ' ')}</span>
              </div>

              {/* VS Badge */}
              <div className="w-12 h-12 rounded-full bg-amber-500 text-white font-black text-lg flex items-center justify-center shadow-lg">
                VS
              </div>

              {/* Player 2 (Opponent) */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-violet-600 text-white flex items-center justify-center text-4xl shadow-lg ring-4 ring-violet-500/20">
                  {opponent.avatar || '👩‍⚕️'}
                </div>
                <span className="mt-3 font-bold text-sm text-zinc-900 dark:text-white">{opponent.name}</span>
                <span className="text-xs text-zinc-400">{opponent.prof || 'All Profs'}</span>
              </div>
            </div>

            {/* Countdown Badge */}
            <div className="space-y-2">
              <span className="text-xs uppercase font-bold text-zinc-400">Battle Starting in</span>
              <div className="text-5xl font-black text-indigo-600 dark:text-indigo-400 animate-pulse">
                {matchFoundCountdown}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STAGE 4: LIVE 1-ON-1 BATTLE ARENA                                         */}
        {/* ========================================================================= */}
        {stage === 'BATTLE' && questions.length > 0 && (
          <div className="space-y-6 flex-1 flex flex-col justify-between">
            {/* Top Scoreboard Bar */}
            <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center justify-between">
              {/* You */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-xl shrink-0">
                  🧑‍⚕️
                </div>
                <div>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white block">You</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    {goal === 'FMGE' ? '+1 correct' : '+4 / −1 marking'}
                  </span>
                </div>
              </div>

              {/* Timer in Center */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full border-4 flex items-center justify-center font-black text-lg transition-colors ${
                    timerSeconds <= 10
                      ? 'border-red-500 text-red-500 animate-pulse'
                      : timerSeconds <= 25
                      ? 'border-amber-500 text-amber-500'
                      : 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  }`}
                >
                  {timerSeconds}
                </div>
                <span className="text-[10px] font-bold uppercase text-zinc-400 mt-1">
                  Q {currentQIndex + 1} of 5
                </span>
              </div>

              {/* Opponent */}
              <div className="flex items-center gap-3 text-right">
                <div>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white block">
                    {opponent?.name || 'Opponent'}
                  </span>
                  <span className="text-[10px] text-zinc-400">Active</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center text-xl shrink-0">
                  {opponent?.avatar || '👩‍⚕️'}
                </div>
              </div>
            </div>

            {/* Question Card */}
            {(() => {
              const q = questions[currentQIndex];
              const selectedOpt = selectedAnswers[q.id]?.key;

              return (
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex-1 flex flex-col justify-between">
                  <div>
                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                        {q.subject}
                      </span>
                      {q.topic && (
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                          {q.topic}
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-md text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40">
                        {q.difficulty}
                      </span>
                    </div>

                    {/* Question Stem */}
                    <h2 className="text-base sm:text-xl font-bold text-zinc-900 dark:text-white leading-relaxed mb-6">
                      {q.questionText}
                    </h2>

                    {/* Attached Diagram if present */}
                    {q.imageUrl && (
                      <div className="mb-6 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 p-2 max-w-sm mx-auto">
                        <img src={q.imageUrl} alt="Diagram" className="max-h-56 mx-auto object-contain rounded-lg" />
                      </div>
                    )}
                  </div>

                  {/* Options List */}
                  <div className="space-y-3 mt-6">
                    {q.options.map((opt) => {
                      const isSelected = selectedOpt === opt.key;
                      let optionClasses =
                        'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40 hover:border-indigo-400 hover:bg-indigo-50/30';

                      if (isRevealingAnswer) {
                        if (isSelected) {
                          optionClasses =
                            'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500';
                        }
                      } else if (isSelected) {
                        optionClasses = 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950 text-indigo-900';
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleSelectOption(opt.key)}
                          disabled={isRevealingAnswer}
                          className={`w-full text-left p-4 rounded-xl border flex items-center gap-3.5 transition-all cursor-pointer ${optionClasses}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-indigo-600 text-white'
                                : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="text-sm font-medium leading-relaxed flex-1">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Bottom Progress Tracker */}
            <div className="flex items-center justify-between text-xs text-zinc-400 px-2">
              <span className="flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                Live Turn Synced
              </span>
              <span>Fast answers break score ties!</span>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STAGE 5: RESULT & SOLUTIONS SCREEN                                        */}
        {/* ========================================================================= */}
        {stage === 'RESULT' && resultData && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Winner Banner */}
            <div
              className={`p-8 rounded-3xl text-center relative overflow-hidden shadow-lg border ${
                resultData.result === 'WIN'
                  ? 'bg-gradient-to-b from-emerald-600 to-emerald-700 text-white border-emerald-500'
                  : resultData.result === 'LOSS'
                  ? 'bg-gradient-to-b from-zinc-800 to-zinc-900 text-white border-zinc-700'
                  : 'bg-gradient-to-b from-amber-600 to-amber-700 text-white border-amber-500'
              }`}
            >
              <div className="text-5xl mb-3">
                {resultData.result === 'WIN' ? '🏆' : resultData.result === 'LOSS' ? '💔' : '🤝'}
              </div>
              <h1 className="text-3xl sm:text-4xl font-black">
                {resultData.result === 'WIN'
                  ? 'VICTORY!'
                  : resultData.result === 'LOSS'
                  ? 'DEFEAT'
                  : 'MATCH DRAW!'}
              </h1>
              <p className="mt-1 text-sm text-white/80">
                {resultData.result === 'WIN'
                  ? `Spectacular performance! +${resultData.pointsEarned} Points added to your Weekly Board.`
                  : resultData.result === 'LOSS'
                  ? 'Great effort! Review the solutions below and rematch.'
                  : 'Evenly matched duel! Speed and scores were identical.'}
              </p>

              {resultData.tieBreakerUsed && (
                <div className="mt-4 inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur">
                  ⏱️ Tie-Breaker Applied: Faster player won the tie!
                </div>
              )}
            </div>

            {/* Faceoff Comparison Card */}
            <div className="grid grid-cols-2 gap-4">
              {/* You */}
              <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center">
                <span className="text-xs uppercase font-bold text-zinc-400">You</span>
                <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
                  {resultData.myStats.score} pts
                </div>
                <div className="mt-3 text-xs text-zinc-500 space-y-1">
                  <div>Correct: <strong className="text-emerald-600">{resultData.myStats.correctCount} / 5</strong></div>
                  <div>Total Time: <strong>{resultData.myStats.totalTimeSeconds}s</strong></div>
                </div>
              </div>

              {/* Opponent */}
              <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center">
                <span className="text-xs uppercase font-bold text-zinc-400">{resultData.opponentStats.name}</span>
                <div className="text-3xl font-black text-violet-600 dark:text-violet-400 mt-1">
                  {resultData.opponentStats.score} pts
                </div>
                <div className="mt-3 text-xs text-zinc-500 space-y-1">
                  <div>Correct: <strong className="text-emerald-600">{resultData.opponentStats.correctCount} / 5</strong></div>
                  <div>Total Time: <strong>{resultData.opponentStats.totalTimeSeconds}s</strong></div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={startMatchmaking}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 flex items-center gap-2 cursor-pointer transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again (Rematch)</span>
              </button>

              <button
                type="button"
                onClick={returnToLobby}
                className="px-5 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm transition-colors cursor-pointer"
              >
                Return to Lobby
              </button>

              <button
                type="button"
                onClick={() => {
                  fetchLeaderboard(goal);
                  setShowLeaderboard(true);
                }}
                className="px-5 py-3 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 font-bold text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                <span>Leaderboard</span>
              </button>
            </div>

            {/* Check Solutions Section */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  Check Solutions & Explanations (All 5 Questions)
                </h3>
              </div>

              <div className="space-y-6">
                {resultData.solutions.map((sol, idx) => {
                  const isCorrect = sol.mySelectedKey === sol.correctOption;
                  const isSkipped = !sol.mySelectedKey;

                  return (
                    <div
                      key={sol.id}
                      className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 space-y-4"
                    >
                      {/* Q Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-semibold text-zinc-500">{sol.subject}</span>
                          <span className="text-[10px] uppercase font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded">
                            {sol.difficulty}
                          </span>
                        </div>

                        <div>
                          {isCorrect ? (
                            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                            </span>
                          ) : isSkipped ? (
                            <span className="text-xs font-semibold text-zinc-400">Skipped (60s)</span>
                          ) : (
                            <span className="text-xs font-bold text-red-500 flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> Wrong
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Question Text */}
                      <p className="text-sm font-semibold text-zinc-900 dark:text-white leading-relaxed">
                        {sol.questionText}
                      </p>

                      {/* Options */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {sol.options.map((opt) => {
                          const isOptCorrect = opt.key === sol.correctOption;
                          const isMyPick = opt.key === sol.mySelectedKey;
                          const isOppPick = opt.key === sol.opponentSelectedKey;

                          let border = 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900';
                          if (isOptCorrect) {
                            border = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                          } else if (isMyPick && !isOptCorrect) {
                            border = 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200 line-through';
                          }

                          return (
                            <div key={opt.key} className={`p-3 rounded-xl border text-xs flex items-center justify-between ${border}`}>
                              <span className="flex items-center gap-2">
                                <strong className="font-mono">{opt.key}.</strong>
                                <span>{opt.text}</span>
                              </span>
                              <div className="flex items-center gap-1 shrink-0">
                                {isMyPick && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                                    You
                                  </span>
                                )}
                                {isOppPick && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300">
                                    Opponent
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Academic Explanation */}
                      {sol.explanation && (
                        <div className="p-3.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs text-zinc-700 dark:text-zinc-300">
                          <strong className="text-indigo-600 dark:text-indigo-400 block mb-1">
                            Explanation:
                          </strong>
                          <span>{sol.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* LEADERBOARD MODAL                                                         */}
        {/* ========================================================================= */}
        {showLeaderboard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                    Weekly Compete Leaderboard
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLeaderboard(false)}
                  className="p-1 rounded-lg text-zinc-400 hover:text-zinc-600"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-zinc-500">
                Ranked by points won in matches. Resets every Monday at 12:00 AM IST.
              </p>

              <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
                {leaderboard.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                      item.isCurrentUser
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-100 font-bold'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 rounded-full font-bold flex items-center justify-center text-[11px] ${
                          item.rank === 1
                            ? 'bg-amber-400 text-amber-950'
                            : item.rank === 2
                            ? 'bg-zinc-300 text-zinc-800'
                            : item.rank === 3
                            ? 'bg-amber-700 text-white'
                            : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
                        {item.rank}
                      </span>
                      <span>{item.name}</span>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-amber-500 block">{item.points} pts</span>
                      <span className="text-[10px] text-zinc-400">{item.wins} wins</span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowLeaderboard(false)}
                className="w-full py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CompetePage() {
  return (
    <React.Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center p-16 text-zinc-400 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            <span>Loading Compete Arena...</span>
          </div>
        </div>
      }
    >
      <CompeteContent />
    </React.Suspense>
  );
}
