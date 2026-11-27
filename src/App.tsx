import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
} from 'firebase/auth';
import {
  Axe,
  BookOpen,
  ChevronDown,
  Clock,
  Coins,
  ExternalLink,
  Flame,
  Heart,
  HelpCircle,
  LogIn,
  LogOut,
  Pause,
  Play,
  RotateCcw,
  Skull,
  Sparkles,
  Trees,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { OST_TOPICS, OstQuestion, OstTopic } from './data/ostTopics';
import {
  GameCanvas,
  HudSnapshot,
  PendingRewardEffect,
  UpgradeRequest,
} from './components/GameCanvas';
import { OstQuestionModal } from './components/OstQuestionModal';
import { PlaybookReferenceModal } from './components/PlaybookReferenceModal';
import { HelpGuideModal } from './components/HelpGuideModal';
import { UpgradeProgressPanel } from './components/UpgradeProgressPanel';
import { RichMathText } from './components/MathExpr';
import { sound } from './utils/sound';
import { auth, googleProvider, isInIframe } from './firebase';
import {
  LeaderboardEntryData,
  loadOrCreatePlayerProfile,
  PlayerProfileData,
  saveRunProgress,
  subscribeLeaderboard,
} from './services/playerService';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'QUESTION' | 'GAME_OVER';
type PlayMode = 'CAMPAIGN' | 'FOCUS';

const STORAGE_KEY = 'whiteout_ost_mastery_v2';
const DEFAULT_OST_TIMER_SECONDS = 120;

interface MasteryMap {
  [questionId: string]: boolean;
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [playMode, setPlayMode] = useState<PlayMode>('CAMPAIGN');
  const [selectedTopicIdx, setSelectedTopicIdx] = useState<number>(0);
  const [wave, setWave] = useState<number>(1);
  const [runId, setRunId] = useState<number>(1);
  const [muted, setMuted] = useState<boolean>(false);
  const [showPlaybook, setShowPlaybook] = useState<boolean>(false);
  const [showHelpGuide, setShowHelpGuide] = useState<boolean>(false);
  const [ostTimerSec, setOstTimerSec] = useState<number>(DEFAULT_OST_TIMER_SECONDS);

  // Firebase Auth & Cloud High Scores
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [signingIn, setSigningIn] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authHelpMode, setAuthHelpMode] = useState<'none' | 'iframe' | 'redirect'>('none');
  const [playerProfile, setPlayerProfile] = useState<PlayerProfileData | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntryData[]>([]);

  const [mastery, setMastery] = useState<MasteryMap>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [hud, setHud] = useState<HudSnapshot>({
    hp: 100,
    maxHp: 100,
    warmth: 100,
    meat: 14,
    wood: 10,
    gold: 0,
    score: 0,
    axesCount: 4,
    killsInWave: 0,
    waveGoal: 10,
    wave: 1,
    upgrades: {
      axeLevel: 1,
      furnaceLevel: 1,
      towerLevel: 0,
      allyLevel: 0,
      territoryLevel: 1,
      marketLevel: 1,
    },
    padQuestionsDone: {
      axeLevel: 0,
      furnaceLevel: 0,
      towerLevel: 0,
      allyLevel: 0,
      territoryLevel: 0,
      marketLevel: 0,
    },
    activeCratePresent: false,
  });

  const [activeQuestion, setActiveQuestion] = useState<{
    topic: OstTopic;
    question: OstQuestion;
    reason: 'crate' | 'wave_boss' | 'timer' | 'upgrade';
    headerTitle: string;
    rewardLabel: string;
    upgradeReq?: UpgradeRequest;
    stepCurrent?: number;
    stepTotal?: number;
  } | null>(null);

  const [pendingReward, setPendingReward] = useState<PendingRewardEffect | null>(null);
  const [forceSpawnCrateSignal, setForceSpawnCrateSignal] = useState<number>(0);
  const [sessionStats, setSessionStats] = useState({
    answered: 0,
    correct: 0,
    kills: 0,
    meatCollected: 0,
    woodCollected: 0,
    score: 0,
    isNewHighScore: false,
  });
  const [usedQuestionIds, setUsedQuestionIds] = useState<Set<string>>(() => new Set());

  // Listen to Firebase Auth state and complete any redirect sign-in
  useEffect(() => {
    let active = true;
    getRedirectResult(auth).catch((err) => {
      if (!active) return;
      const code = (err as { code?: string })?.code ?? '';
      if (code && code !== 'auth/no-current-user') {
        setAuthError('Redirect sign-in could not be completed. Please try again.');
      }
    });

    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setAuthError(null);
      setAuthHelpMode('none');
      if (nextUser) {
        try {
          const profile = await loadOrCreatePlayerProfile(nextUser);
          if (active) setPlayerProfile(profile);
          if (profile.masteredIds.length > 0 && active) {
            setMastery((prev) => {
              const merged = { ...prev };
              for (const id of profile.masteredIds) {
                merged[id] = true;
              }
              return merged;
            });
          }
        } catch (err) {
          console.error(err);
        }
      } else {
        setPlayerProfile(null);
        setLeaderboard([]);
      }
      setAuthLoading(false);
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  // Subscribe to Top Survivors Leaderboard when signed in
  useEffect(() => {
    if (!user) return;
    const unsub = subscribeLeaderboard(
      (entries) => setLeaderboard(entries),
      (err) => console.error('Leaderboard listener error:', err)
    );
    return () => unsub();
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mastery));
    } catch {
      // Ignore storage errors
    }
  }, [mastery]);

  const handleRedirectSignIn = async () => {
    if (signingIn) return;
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Redirect sign-in failed.';
      setAuthError(msg);
      setSigningIn(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (signingIn) return;
    setSigningIn(true);
    setAuthError(null);
    setAuthHelpMode('none');
    const startedAt = Date.now();
    const inIframe = isInIframe();

    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      const elapsed = Date.now() - startedAt;

      // On mobile top-level tabs, seamlessly fall back to redirect if popups are blocked
      if (
        !inIframe &&
        (code === 'auth/popup-blocked' ||
          code === 'auth/operation-not-supported-in-this-environment')
      ) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch {
          // Fall through to helpful error banner
        }
      }

      const autoDisappeared =
        code === 'auth/popup-closed-by-user' && elapsed < 3500;

      if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `This domain (${window.location.hostname}) is not authorized for Google Sign-In.`
        );
      } else if (
        autoDisappeared ||
        code === 'auth/popup-blocked' ||
        code === 'auth/cancelled-popup-request' ||
        code === 'auth/operation-not-supported-in-this-environment' ||
        code === 'auth/internal-error'
      ) {
        if (inIframe) {
          setAuthHelpMode('iframe');
          setAuthError(
            'Mobile browsers often close Google sign-in popups inside embedded previews. Open this app in a full browser tab to sign in.'
          );
        } else {
          setAuthHelpMode('redirect');
          setAuthError(
            'Your mobile browser closed or blocked the Google sign-in popup. Allow pop-ups or use Redirect Sign-In below.'
          );
        }
      } else if (code !== 'auth/popup-closed-by-user') {
        setAuthError(
          'Google sign-in could not be completed. Please try again.'
        );
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
  };

  const currentTopic = OST_TOPICS[selectedTopicIdx] ?? OST_TOPICS[0];

  const totalMastered = useMemo(() => {
    let count = 0;
    for (const t of OST_TOPICS) {
      for (const q of t.questions) {
        if (mastery[q.id]) count++;
      }
    }
    return count;
  }, [mastery]);

  const totalQuestions = useMemo(
    () => OST_TOPICS.reduce((acc, t) => acc + t.questions.length, 0),
    []
  );

  const toggleMute = () => {
    const next = !muted;
    sound.muted = next;
    setMuted(next);
  };

  const pickQuestionForTopic = useCallback(
    (topic: OstTopic): OstQuestion => {
      const unseen = topic.questions.filter((q) => !usedQuestionIds.has(q.id));
      const pool = unseen.length > 0 ? unseen : topic.questions;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      setUsedQuestionIds((prev) => {
        const next = new Set(prev);
        if (unseen.length === 0) {
          topic.questions.forEach((q) => next.delete(q.id));
        }
        next.add(picked.id);
        return next;
      });
      return picked;
    },
    [usedQuestionIds]
  );

  const startExpedition = (topicIndex = selectedTopicIdx, mode = playMode) => {
    setSelectedTopicIdx(topicIndex);
    setPlayMode(mode);
    setWave(1);
    setRunId((r) => r + 1);
    setOstTimerSec(DEFAULT_OST_TIMER_SECONDS);
    setSessionStats({
      answered: 0,
      correct: 0,
      kills: 0,
      meatCollected: 0,
      woodCollected: 0,
      score: 0,
      isNewHighScore: false,
    });
    setActiveQuestion(null);
    setPendingReward(null);
    setHud({
      hp: 100,
      maxHp: 100,
      warmth: 100,
      meat: 14,
      wood: 10,
      gold: 0,
      score: 0,
      axesCount: 4,
      killsInWave: 0,
      waveGoal: 10,
      wave: 1,
      upgrades: {
        axeLevel: 1,
        furnaceLevel: 1,
        towerLevel: 0,
        allyLevel: 0,
        territoryLevel: 1,
        marketLevel: 1,
      },
      padQuestionsDone: {
        axeLevel: 0,
        furnaceLevel: 0,
        towerLevel: 0,
        allyLevel: 0,
        territoryLevel: 0,
        marketLevel: 0,
      },
      activeCratePresent: false,
    });
    setGameState('PLAYING');
  };

  const persistProgress = useCallback(
    async (
      score: number,
      reachedWave: number,
      kills: number,
      correctDelta: number,
      answeredDelta: number,
      nextMastery: MasteryMap
    ) => {
      if (!user || !playerProfile) return;
      try {
        const masteredIds = Object.keys(nextMastery).filter((k) => nextMastery[k]);
        const updated = await saveRunProgress(user, playerProfile, {
          score,
          wave: reachedWave,
          kills,
          ostCorrectDelta: correctDelta,
          ostAnsweredDelta: answeredDelta,
          masteredIds,
        });
        setPlayerProfile(updated);
      } catch (err) {
        console.error('Failed saving high score:', err);
      }
    },
    [user, playerProfile]
  );

  const handleTriggerQuestion = useCallback(
    (reason: 'crate' | 'wave_boss' | 'timer') => {
      const topic = OST_TOPICS[selectedTopicIdx] ?? OST_TOPICS[0];
      const question = pickQuestionForTopic(topic);
      const headerTitle =
        reason === 'wave_boss'
          ? `Wave ${wave} Boss Cleared!`
          : reason === 'timer'
          ? '2-Minute Blizzard OST Check'
          : 'Supply Drop Challenge';
      const rewardLabel =
        reason === 'wave_boss'
          ? '+2 Axes · +22 Meat · +16 Wood · +350 pts'
          : reason === 'timer'
          ? '+10 Meat · +8 Wood · +25% Warmth · +200 pts'
          : '+1 Axe · +16 Meat · +12 Wood · +250 pts';
      setActiveQuestion({ topic, question, reason, headerTitle, rewardLabel });
      setGameState('QUESTION');
    },
    [selectedTopicIdx, pickQuestionForTopic, wave]
  );

  const handleRequestUpgrade = useCallback(
    (req: UpgradeRequest) => {
      const topic = OST_TOPICS[selectedTopicIdx] ?? OST_TOPICS[0];
      const question = pickQuestionForTopic(topic);
      const stepCurrent = Math.min(req.requiredCount, req.solvedCount + 1);
      setActiveQuestion({
        topic,
        question,
        reason: 'upgrade',
        headerTitle: `Upgrade ${req.label} → Lv.${req.nextLevel}`,
        rewardLabel: `${req.label} Lv.${req.nextLevel} (${req.meatCost}M · ${req.woodCost}W)`,
        upgradeReq: req,
        stepCurrent,
        stepTotal: req.requiredCount,
      });
      setGameState('QUESTION');
    },
    [selectedTopicIdx, pickQuestionForTopic]
  );

  // 2-Minute (120s) default active-play OST question timer
  useEffect(() => {
    if (gameState !== 'PLAYING' || showPlaybook || showHelpGuide) return;
    const interval = window.setInterval(() => {
      setOstTimerSec((prev) => {
        if (prev <= 1) {
          handleTriggerQuestion('timer');
          return DEFAULT_OST_TIMER_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [gameState, showPlaybook, showHelpGuide, handleTriggerQuestion]);

  const handleQuestionComplete = (correct: boolean) => {
    if (!activeQuestion) return;

    const nextMastery = correct
      ? { ...mastery, [activeQuestion.question.id]: true }
      : mastery;
    if (correct) {
      setMastery(nextMastery);
    }

    // Handle multi-question Camp Upgrade chains
    if (activeQuestion.reason === 'upgrade' && activeQuestion.upgradeReq) {
      const req = activeQuestion.upgradeReq;
      const currentStep = activeQuestion.stepCurrent ?? 1;
      const totalSteps = activeQuestion.stepTotal ?? 1;

      setSessionStats((prev) => ({
        ...prev,
        answered: prev.answered + 1,
        correct: prev.correct + (correct ? 1 : 0),
        score: hud.score + (correct ? 120 : 0),
      }));

      persistProgress(
        hud.score + (correct ? 120 : 0),
        wave,
        sessionStats.kills,
        correct ? 1 : 0,
        1,
        nextMastery
      );

      if (correct && currentStep < totalSteps) {
        // Save partial question progress & immediately chain to next OST question!
        setPendingReward({
          id: Date.now(),
          type: 'UPGRADE_STEP',
          padKey: req.padKey,
          padLabel: req.label,
          solvedCount: currentStep,
        });
        const topic = OST_TOPICS[selectedTopicIdx] ?? OST_TOPICS[0];
        const nextQ = pickQuestionForTopic(topic);
        setActiveQuestion({
          topic,
          question: nextQ,
          reason: 'upgrade',
          headerTitle: `Upgrade ${req.label} → Lv.${req.nextLevel}`,
          rewardLabel: `${req.label} Lv.${req.nextLevel} (${req.meatCost}M · ${req.woodCost}W)`,
          upgradeReq: { ...req, solvedCount: currentStep },
          stepCurrent: currentStep + 1,
          stepTotal: totalSteps,
        });
        return;
      }

      if (correct && currentStep >= totalSteps) {
        setPendingReward({
          id: Date.now(),
          type: 'UPGRADE_COMPLETE',
          padKey: req.padKey,
          padLabel: req.label,
          meatCost: req.meatCost,
          woodCost: req.woodCost,
          bonusScore: 150,
        });
      } else {
        // Wrong answer: keep previously solved questions on this pad, don't spend materials
        setPendingReward({
          id: Date.now(),
          type: 'WRONG_PENALTY',
        });
      }

      setActiveQuestion(null);
      setGameState('PLAYING');
      return;
    }

    const bonusScore = correct
      ? activeQuestion.reason === 'wave_boss'
        ? 350
        : activeQuestion.reason === 'timer'
        ? 200
        : 250
      : 0;
    const nextWave = activeQuestion.reason === 'wave_boss' ? wave + 1 : wave;

    setSessionStats((prev) => ({
      ...prev,
      answered: prev.answered + 1,
      correct: prev.correct + (correct ? 1 : 0),
      score: hud.score + bonusScore,
    }));

    if (correct) {
      if (activeQuestion.reason === 'timer') {
        setPendingReward({
          id: Date.now(),
          type: 'TIMER_BOOST',
          bonusMeat: 10,
          bonusWood: 8,
          bonusScore,
        });
      } else {
        setPendingReward({
          id: Date.now(),
          type: 'CORRECT_BOOST',
          bonusAxes: activeQuestion.reason === 'wave_boss' ? 2 : 1,
          bonusMeat: activeQuestion.reason === 'wave_boss' ? 22 : 16,
          bonusWood: activeQuestion.reason === 'wave_boss' ? 16 : 12,
          bonusScore,
        });
      }
    } else {
      setPendingReward({
        id: Date.now(),
        type: 'WRONG_PENALTY',
      });
    }

    persistProgress(hud.score + bonusScore, nextWave, sessionStats.kills, correct ? 1 : 0, 1, nextMastery);

    if (activeQuestion.reason === 'wave_boss') {
      setWave(nextWave);
      if (playMode === 'CAMPAIGN') {
        setSelectedTopicIdx((idx) => (idx + 1) % OST_TOPICS.length);
      }
    }

    setActiveQuestion(null);
    setGameState('PLAYING');
  };

  const handleGameOver = useCallback(
    (stats: {
      kills: number;
      wave: number;
      meatCollected: number;
      woodCollected: number;
      score: number;
    }) => {
      const previousBest = playerProfile?.highScore ?? 0;
      const isNewHigh = stats.score > previousBest && stats.score > 0;

      setSessionStats((prev) => ({
        ...prev,
        kills: stats.kills,
        meatCollected: stats.meatCollected,
        woodCollected: stats.woodCollected,
        score: stats.score,
        isNewHighScore: isNewHigh,
      }));
      setWave(stats.wave);
      setGameState('GAME_OVER');

      persistProgress(stats.score, stats.wave, stats.kills, 0, 0, mastery);
    },
    [playerProfile, persistProgress, mastery]
  );

  // Escape key pause toggle
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showHelpGuide) {
          setShowHelpGuide(false);
        } else if (showPlaybook) {
          setShowPlaybook(false);
        } else if (gameState === 'PLAYING') {
          setGameState('PAUSED');
        } else if (gameState === 'PAUSED') {
          setGameState('PLAYING');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, showPlaybook, showHelpGuide]);

  const masteredInSelected = currentTopic.questions.filter((q) => mastery[q.id]).length;

  // TITLE MENU SCREEN
  if (gameState === 'TITLE_MENU') {
    return (
      <div className="min-h-screen bg-[#0b1929] text-slate-100 flex flex-col">
        {/* Top Bar Contract: Brand — Navigation/Stats — Primary Action */}
        <header className="border-b border-slate-800 bg-[#081320]">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
            <span className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0">
              Whiteout Survival
            </span>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
              <button
                type="button"
                onClick={() => setShowHelpGuide(true)}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>How to Play</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPlaybook(true)}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Playbook Guide
              </button>
              <span className="text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                Mastered {totalMastered}/{totalQuestions}
              </span>
              {playerProfile && (
                <span className="text-amber-300 font-mono-num whitespace-nowrap shrink-0 tabular-nums">
                  Best {playerProfile.highScore.toLocaleString()} pts
                </span>
              )}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              {authLoading ? (
                <span className="text-xs text-slate-400">Checking account…</span>
              ) : user ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || 'Player'}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full border border-sky-400/60 object-cover"
                      />
                    ) : (
                      <span className="w-7 h-7 rounded-full bg-sky-500/20 border border-sky-400/50 flex items-center justify-center font-bold text-sky-300">
                        {(user.displayName || 'S')[0].toUpperCase()}
                      </span>
                    )}
                    <span className="hidden sm:inline font-semibold max-w-[140px] truncate">
                      {playerProfile?.displayName || user.displayName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={signingIn}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-100 disabled:opacity-60 text-slate-900 text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow"
                >
                  <LogIn className="w-4 h-4 text-sky-600" />
                  <span>{signingIn ? 'Signing in…' : 'Sign in with Google'}</span>
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-8">
          {authError && (
            <div className="rounded-lg border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-100 flex flex-wrap items-center justify-between gap-3">
              <span>{authError}</span>
              {authHelpMode === 'iframe' && (
                <a
                  href={typeof window !== 'undefined' ? window.location.href : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
                  <span>Open in Full Browser Tab</span>
                </a>
              )}
              {authHelpMode === 'redirect' && (
                <button
                  type="button"
                  onClick={handleRedirectSignIn}
                  disabled={signingIn}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 disabled:opacity-60 text-slate-900 text-xs font-bold whitespace-nowrap shrink-0"
                >
                  <LogIn className="w-3.5 h-3.5 text-sky-600" />
                  <span>Use Redirect Sign-In</span>
                </button>
              )}
            </div>
          )}

          {/* Hero + Topic Dropdown Setup */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#102338] p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <div className="text-xs font-medium text-sky-300 flex items-center gap-2">
                  <span>Algebra 1 OST Playbook Edition</span>
                  <span aria-hidden="true">·</span>
                  <span>Endless Waves &amp; Territory Expansion</span>
                </div>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.05] text-balance max-w-2xl">
                  Chop Pines. Expand Camp. Master the Algebra 1 OST.
                </h1>
                <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
                  Slice polar bears with your orbiting axes for meat, chop down snow-capped pines for wood, expand your wooden stockade outward into deeper waves, and solve OST Playbook challenges to unlock extra axes and climb the high-score board.
                </p>
              </div>

              {/* Simplified Clear Study Mode & Topic Setup */}
              <div className="rounded-xl border border-slate-700/80 bg-[#0b1929]/90 p-4 sm:p-5 space-y-4">
                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-sky-300">
                    1. Choose How You Want to Study
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPlayMode('CAMPAIGN');
                        setSelectedTopicIdx(0);
                      }}
                      className={`text-left rounded-lg border p-3.5 transition-all ${
                        playMode === 'CAMPAIGN'
                          ? 'border-sky-400 bg-sky-500/15 text-white'
                          : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <div className="text-sm font-bold text-white">All 11 Topics (Progression)</div>
                      <div className="text-xs text-slate-300 mt-1">
                        Starts at Topic 01 and advances through all 11 OST topics each wave.
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPlayMode('FOCUS')}
                      className={`text-left rounded-lg border p-3.5 transition-all ${
                        playMode === 'FOCUS'
                          ? 'border-sky-400 bg-sky-500/15 text-white'
                          : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <div className="text-sm font-bold text-white">Select One Topic</div>
                      <div className="text-xs text-slate-300 mt-1">
                        Practice one chosen Algebra 1 OST topic until you switch.
                      </div>
                    </button>
                  </div>
                </div>

                {playMode === 'FOCUS' ? (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ost-topic-select"
                      className="block text-xs font-semibold text-sky-300"
                    >
                      2. Pick Your Topic
                    </label>
                    <div className="relative">
                      <select
                        id="ost-topic-select"
                        value={selectedTopicIdx}
                        onChange={(e) => setSelectedTopicIdx(Number(e.target.value))}
                        className="w-full appearance-none rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 pr-9 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                      >
                        {OST_TOPICS.map((t, idx) => (
                          <option key={t.id} value={idx}>
                            {String(t.number).padStart(2, '0')}. {t.title}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-xs text-slate-300">
                    <span className="font-semibold text-sky-300">Progression Order:</span>{' '}
                    Wave 1 starts on{' '}
                    <span className="text-white font-semibold">
                      {String(OST_TOPICS[0].number).padStart(2, '0')}. {OST_TOPICS[0].title}
                    </span>{' '}
                    and advances through Topic {OST_TOPICS.length} (you can switch topics anytime in the Pause menu).
                  </div>
                )}

                {/* Selected Topic Summary */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs">
                  <div className="space-y-0.5">
                    <div className="text-slate-200 font-semibold">
                      {playMode === 'CAMPAIGN' ? 'Starting Topic: ' : 'Active Topic: '}
                      {String(currentTopic.number).padStart(2, '0')}. {currentTopic.title}
                    </div>
                    <div className="text-slate-400 font-mono-num tabular-nums">
                      Mastered {masteredInSelected}/{currentTopic.questions.length} questions · {currentTopic.subtitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPlaybook(true)}
                    className="inline-flex items-center gap-1.5 text-sky-300 hover:text-sky-200 font-semibold whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Topic Notes</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-400">
                  {user
                    ? `Signed in as ${playerProfile?.displayName || user.displayName} · High scores save automatically`
                    : 'Sign in with Google above to save your high score & climb the leaderboard'}
                </div>

                <button
                  type="button"
                  onClick={() => startExpedition(selectedTopicIdx, playMode)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0 shadow-lg"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Expedition</span>
                </button>
              </div>
            </div>

            {/* Right Column: Survival Mechanics + Google High Score Leaderboard */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="rounded-xl border border-slate-800 bg-[#0d1d2f] p-6 space-y-4">
                <h2 className="font-display text-2xl font-bold text-white tracking-tight">
                  Survival Mechanics
                </h2>
                <div className="space-y-3 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <Axe className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-white">Orbiting Axes &amp; Hand Swing:</span> Move with <span className="font-mono-num text-sky-300">WASD</span>, Arrows, or drag. Axes slice bears for Meat and chop pines for Wood.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Trees className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-white">Camp Upgrades &amp; Meat Market:</span> Sell Meat at the Market for Gold &amp; points, and upgrade the <span className="text-sky-300">Meat Market</span> (plus Forge, Furnace, Tower, Ally &amp; Land) with <span className="text-sky-300">1–3 OST questions</span>.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-white">2-Minute Blizzard Checks &amp; Crates:</span> An OST check triggers every <span className="font-mono-num text-amber-300">2:00</span> by default alongside Supply Crates and Wave Alpha Bears.
                    </div>
                  </div>
                </div>
              </div>

              {/* Cloud High Scores / Leaderboard */}
              <div className="flex-1 rounded-xl border border-slate-800 bg-[#0d1d2f] p-6 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-400" />
                    <h2 className="font-display text-2xl font-bold text-white tracking-tight">
                      High Scores
                    </h2>
                  </div>
                  {playerProfile && (
                    <span className="text-xs font-mono-num text-amber-300 tabular-nums">
                      Your Best: {playerProfile.highScore.toLocaleString()}
                    </span>
                  )}
                </div>

                {!user ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-4 space-y-3">
                    <p className="text-sm text-slate-300 max-w-xs">
                      Sign in with Google to save your personal high score, highest wave, and mastered OST topics.
                    </p>
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      disabled={signingIn}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-100 disabled:opacity-60 text-slate-900 text-xs font-bold transition-colors"
                    >
                      <LogIn className="w-4 h-4 text-sky-600" />
                      <span>{signingIn ? 'Signing in…' : 'Sign in with Google'}</span>
                    </button>
                  </div>
                ) : leaderboard.length === 0 ? (
                  <p className="text-sm text-slate-400 py-4 text-center">
                    Complete a wave or run to post the first score on the board.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-800/80 text-sm">
                    {leaderboard.slice(0, 5).map((entry, idx) => {
                      const isMe = entry.uid === user.uid;
                      return (
                        <div
                          key={entry.uid}
                          className={`py-2 flex items-center justify-between gap-3 ${
                            isMe ? 'text-amber-300 font-semibold' : 'text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono-num text-xs w-5 text-slate-400 tabular-nums">
                              #{idx + 1}
                            </span>
                            <span className="truncate">{entry.displayName}</span>
                          </div>
                          <div className="flex items-center gap-3 font-mono-num text-xs shrink-0 tabular-nums">
                            <span className="text-slate-400">W{entry.highestWave}</span>
                            <span className="font-bold">{entry.highScore.toLocaleString()}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Compact Playbook Quick Preview */}
          <section className="rounded-xl border border-slate-800 bg-[#0d1d2f] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="text-xs font-semibold text-sky-300">
                Active Topic Strategy · {String(currentTopic.number).padStart(2, '0')}. {currentTopic.title}
              </div>
              <div className="text-sm text-slate-200">
                <RichMathText text={currentTopic.playbookStrategy[0]} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPlaybook(true)}
              className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
            >
              View All 11 Playbook Sheets
            </button>
          </section>
        </main>

        {showHelpGuide && (
          <HelpGuideModal
            onClose={() => setShowHelpGuide(false)}
            onOpenPlaybook={() => setShowPlaybook(true)}
          />
        )}

        {showPlaybook && (
          <PlaybookReferenceModal
            onClose={() => setShowPlaybook(false)}
            activeTopicId={currentTopic.id}
          />
        )}
      </div>
    );
  }

  // ACTIVE PLAY VIEW
  const hpPct = Math.max(0, Math.min(100, (hud.hp / hud.maxHp) * 100));
  const warmthPct = Math.max(0, Math.min(100, hud.warmth));

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#0b1929] select-none">
      {/* Upgraded Whiteout Survival Top Gameplay HUD */}
      <header className="z-20 border-b border-slate-800 bg-[#081320]/95 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Wave, Territory, and Topic Dropdown Menu */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex flex-col">
            <div className="text-xs font-bold text-white font-mono-num tabular-nums flex items-center gap-1.5">
              <span>Wave {wave}</span>
              <span className="text-slate-500">·</span>
              <span className="text-sky-300">Zone {hud.upgrades.territoryLevel}</span>
            </div>
            <div className="text-[11px] text-slate-400 font-mono-num tabular-nums">
              {hud.killsInWave}/{hud.waveGoal} Bears · Score {hud.score.toLocaleString()}
            </div>
          </div>

          <div className="relative">
            <select
              aria-label="Select OST Topic"
              value={selectedTopicIdx}
              onChange={(e) => setSelectedTopicIdx(Number(e.target.value))}
              className="appearance-none text-xs font-semibold bg-slate-900 border border-slate-700 rounded-md pl-2.5 pr-7 py-1.5 text-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400 max-w-[195px] truncate"
            >
              {OST_TOPICS.map((t, idx) => (
                <option key={t.id} value={idx}>
                  {String(t.number).padStart(2, '0')}. {t.shortTitle}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Center: Visual Bars & Resource Counters */}
        <div className="flex items-center gap-3 sm:gap-4 text-xs font-mono-num tabular-nums">
          {/* HP Bar */}
          <div className="flex items-center gap-1.5" title="Survivor Health">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400/30 shrink-0" />
            <div className="w-16 sm:w-20 h-2.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
              <div
                className="h-full bg-rose-500 transition-all duration-150"
                style={{ width: `${hpPct}%` }}
              />
            </div>
            <span className="text-slate-100 font-bold">
              {hud.hp}/{hud.maxHp}
            </span>
          </div>

          {/* Warmth Bar */}
          <div className="flex items-center gap-1.5" title="Body Warmth">
            <Flame className={`w-4 h-4 shrink-0 ${hud.warmth < 35 ? 'text-sky-300' : 'text-amber-400'}`} />
            <div className="hidden sm:block w-14 h-2.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
              <div
                className={`h-full transition-all duration-150 ${
                  hud.warmth < 35 ? 'bg-sky-400' : 'bg-amber-400'
                }`}
                style={{ width: `${warmthPct}%` }}
              />
            </div>
            <span className={hud.warmth < 35 ? 'text-sky-300 font-bold' : 'text-amber-200 font-bold'}>
              {hud.warmth}%
            </span>
          </div>

          {/* Meat */}
          <div className="flex items-center gap-1" title="Meat (M) — Used for Upgrades or Selling at Market">
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
              <ellipse cx="7" cy="14" rx="4.2" ry="2.6" transform="rotate(-25 7 14)" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
              <circle cx="4.5" cy="13.5" r="1.8" fill="#f8fafc" />
              <circle cx="5.4" cy="16" r="1.8" fill="#f8fafc" />
              <ellipse cx="14" cy="11" rx="7.2" ry="5.2" transform="rotate(-12 14 11)" fill="#dc2626" stroke="#fee2e2" strokeWidth="1.4" />
              <ellipse cx="15" cy="10.2" rx="2.6" ry="1.5" transform="rotate(-12 15 10.2)" fill="#fca5a5" />
            </svg>
            <span className="text-red-200 font-bold">{hud.meat}M</span>
          </div>

          {/* Wood */}
          <div className="flex items-center gap-1" title="Wood (W) — Chopped from Pines for Camp Upgrades">
            <Trees className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="text-amber-200 font-bold">{hud.wood}W</span>
          </div>

          {/* Gold */}
          <div className="flex items-center gap-1.5" title="Gold from Selling Meat (Trade for Wood)">
            <Coins className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
            <span className="text-yellow-200 font-bold">{hud.gold}</span>
          </div>

          {/* Axes */}
          <div className="hidden lg:flex items-center gap-1" title="Orbiting Axes">
            <Axe className="w-4 h-4 text-sky-300" />
            <span className="text-sky-200 font-bold">{hud.axesCount}</span>
          </div>

          {/* 2-Minute OST Check Timer */}
          <div
            className={`flex items-center gap-1 px-2 py-1 rounded border ${
              ostTimerSec <= 15
                ? 'border-amber-400/60 bg-amber-500/15 text-amber-300'
                : 'border-slate-700 bg-slate-900/90 text-sky-200'
            }`}
            title="Time until next automatic 2-minute OST question"
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span className="font-bold">
              {String(Math.floor(ostTimerSec / 60)).padStart(2, '0')}:
              {String(ostTimerSec % 60).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Right: Actions & Google Account */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setForceSpawnCrateSignal((s) => s + 1)}
            disabled={hud.activeCratePresent}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{hud.activeCratePresent ? 'Crate Active' : 'OST Crate'}</span>
          </button>

          {!user && (
            <button
              type="button"
              onClick={handleGoogleSignIn}
              title="Sign in with Google to save high scores"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs transition-colors whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3.5 h-3.5 text-sky-600" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowHelpGuide(true)}
            aria-label="Open Help Guide"
            title="Survivor Field Guide (How to Play)"
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-slate-700 bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Help</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPlaybook(true)}
            aria-label="Open Playbook Guide"
            title="Algebra 1 OST Playbook Notes"
            className="p-2 rounded-md border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute Sound' : 'Mute Sound'}
            className="p-2 rounded-md border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setGameState(gameState === 'PAUSED' ? 'PLAYING' : 'PAUSED')}
            aria-label="Pause Game"
            className="p-2 rounded-md border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors"
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Arena Viewport */}
      <div className="relative flex-1 overflow-hidden">
        <GameCanvas
          key={runId}
          paused={gameState !== 'PLAYING' || showPlaybook || showHelpGuide}
          wave={wave}
          pendingReward={pendingReward}
          onConsumeReward={() => setPendingReward(null)}
          onTriggerQuestion={handleTriggerQuestion}
          onRequestUpgrade={handleRequestUpgrade}
          onHudUpdate={setHud}
          onGameOver={handleGameOver}
          forceSpawnCrateSignal={forceSpawnCrateSignal}
        />

        {/* Camp Unlock & Upgrade Progress Tracker */}
        <UpgradeProgressPanel
          meat={hud.meat}
          wood={hud.wood}
          upgrades={hud.upgrades}
          padQuestionsDone={hud.padQuestionsDone}
        />

        {/* Bottom-Left Controls Hint */}
        <div className="pointer-events-none hidden md:flex absolute bottom-3 left-3 rounded-lg border border-slate-800/80 bg-[#081320]/80 px-3 py-1.5 text-xs text-slate-300 items-center gap-2">
          <span>WASD / Drag to move</span>
          <span aria-hidden="true">·</span>
          <span>Chop pines for Wood</span>
          <span aria-hidden="true">·</span>
          <span>Sell Meat at Market for Gold &amp; Score</span>
        </div>

        {/* OST Question Modal */}
        {gameState === 'QUESTION' && activeQuestion && (
          <OstQuestionModal
            topic={activeQuestion.topic}
            question={activeQuestion.question}
            headerTitle={activeQuestion.headerTitle}
            rewardLabel={activeQuestion.rewardLabel}
            stepCurrent={activeQuestion.stepCurrent}
            stepTotal={activeQuestion.stepTotal}
            onComplete={handleQuestionComplete}
            onCancel={
              activeQuestion.reason === 'upgrade'
                ? () => {
                    setActiveQuestion(null);
                    setGameState('PLAYING');
                  }
                : undefined
            }
          />
        )}

        {/* Pause Modal */}
        {gameState === 'PAUSED' && !showPlaybook && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-xl border border-slate-700 bg-[#0f2236] p-6 space-y-5 shadow-2xl">
              <div>
                <div className="text-xs font-semibold text-sky-300">Expedition Paused</div>
                <h2 className="font-display text-3xl font-bold text-white mt-0.5">
                  Topic {currentTopic.number}: {currentTopic.title}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm font-mono-num tabular-nums">
                <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-3">
                  <div className="text-xs text-slate-400">Current Score</div>
                  <div className="text-lg font-bold text-amber-300">{hud.score.toLocaleString()}</div>
                </div>
                <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-3">
                  <div className="text-xs text-slate-400">OST Accuracy</div>
                  <div className="text-lg font-bold text-white">
                    {sessionStats.correct}/{sessionStats.answered}
                  </div>
                </div>
              </div>

              {/* Change Topic or Mode Mid-Game */}
              <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-sky-300">Change Study Topic</span>
                  <div className="flex items-center gap-1 p-0.5 rounded-md bg-slate-950 border border-slate-700">
                    <button
                      type="button"
                      onClick={() => setPlayMode('CAMPAIGN')}
                      className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                        playMode === 'CAMPAIGN'
                          ? 'bg-sky-500 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      All 11
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlayMode('FOCUS')}
                      className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                        playMode === 'FOCUS'
                          ? 'bg-sky-500 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Single Topic
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <select
                    aria-label="Change OST Topic in Pause Menu"
                    value={selectedTopicIdx}
                    onChange={(e) => setSelectedTopicIdx(Number(e.target.value))}
                    className="w-full appearance-none rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 pr-8 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                  >
                    {OST_TOPICS.map((t, idx) => (
                      <option key={t.id} value={idx}>
                        {String(t.number).padStart(2, '0')}. {t.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setGameState('PLAYING')}
                  className="w-full py-2.5 px-4 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Resume Survival</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowHelpGuide(true)}
                  className="w-full py-2.5 px-4 rounded-lg border border-amber-400/35 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Open Help Guide</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGameState('TITLE_MENU')}
                  className="w-full py-2.5 px-4 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm transition-colors"
                >
                  Return to Topic Menu
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Game Over Modal */}
        {gameState === 'GAME_OVER' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-xl border border-rose-500/40 bg-[#0f2236] p-6 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center">
                    <Skull className="w-6 h-6 text-rose-400" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-rose-300">Expedition Ended</div>
                    <h2 className="font-display text-3xl font-bold text-white">Frozen in the Storm</h2>
                  </div>
                </div>
                {sessionStats.isNewHighScore && (
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    New Record!
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm font-mono-num tabular-nums">
                <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-3">
                  <div className="text-xs text-slate-400">Final Score</div>
                  <div className="text-lg font-bold text-amber-300">{sessionStats.score.toLocaleString()}</div>
                </div>
                <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-3">
                  <div className="text-xs text-slate-400">Wave Reached</div>
                  <div className="text-lg font-bold text-white">Wave {wave}</div>
                </div>
                <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-3">
                  <div className="text-xs text-slate-400">OST Questions</div>
                  <div className="text-lg font-bold text-emerald-300">
                    {sessionStats.correct}/{sessionStats.answered} Correct
                  </div>
                </div>
                <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-3">
                  <div className="text-xs text-slate-400">Meat &amp; Wood</div>
                  <div className="text-lg font-bold text-slate-100">
                    {sessionStats.meatCollected}M · {sessionStats.woodCollected}W
                  </div>
                </div>
              </div>

              {!user && (
                <div className="space-y-2.5">
                  {authError && (
                    <div className="rounded-lg border border-rose-500/40 bg-rose-950/40 px-3 py-2.5 text-xs text-rose-100 space-y-2">
                      <p>{authError}</p>
                      {authHelpMode === 'iframe' && (
                        <a
                          href={typeof window !== 'undefined' ? window.location.href : '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-slate-100 text-slate-900 font-bold"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
                          <span>Open in Full Browser Tab</span>
                        </a>
                      )}
                      {authHelpMode === 'redirect' && (
                        <button
                          type="button"
                          onClick={handleRedirectSignIn}
                          disabled={signingIn}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-slate-100 disabled:opacity-60 text-slate-900 font-bold"
                        >
                          <LogIn className="w-3.5 h-3.5 text-sky-600" />
                          <span>Use Redirect Sign-In</span>
                        </button>
                      )}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={signingIn}
                    className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-slate-100 disabled:opacity-60 text-slate-900 font-bold text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <LogIn className="w-4 h-4 text-sky-600" />
                    <span>{signingIn ? 'Signing in…' : 'Sign in with Google to Save High Scores'}</span>
                  </button>
                </div>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => startExpedition(selectedTopicIdx, playMode)}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGameState('TITLE_MENU')}
                  className="py-2.5 px-4 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  Topic Menu
                </button>
              </div>
            </div>
          </div>
        )}

        {showHelpGuide && (
          <HelpGuideModal
            onClose={() => setShowHelpGuide(false)}
            onOpenPlaybook={() => setShowPlaybook(true)}
          />
        )}

        {showPlaybook && (
          <PlaybookReferenceModal
            onClose={() => setShowPlaybook(false)}
            activeTopicId={currentTopic.id}
          />
        )}
      </div>
    </div>
  );
}
