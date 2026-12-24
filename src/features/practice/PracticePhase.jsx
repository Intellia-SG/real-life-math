// src/features/practice/PracticePhase.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import BossBattleModal from '../../components/BossBattleModal.jsx';
import BadgesModal from '../../components/BadgesModal.jsx';
import { WORLDS, PRACTICE_MODES, XP_REWARDS } from '../../config/worlds.config.js';
import { generateModeQuestions } from '../../core/questions/questionFactory.js';
import { calcStars, checkBadges } from '../../core/questions/questionBank.js';
import { narrate, stopNarration, playClickSound, playCorrectChime, sounds } from '../../utils/audio.js';
import {
  CORRECT_NARRATIONS,
  WRONG_NARRATIONS,
  playHintNarration,
  bossBattleNarration,
  bossWinNarration,
  worldCompleteNarration,
} from '../../utils/narration.js';

export default function PracticePhase({
  audioEnabled = true,
  xp = 0,
  streak = 0,
  bestStreak = 0,
  badges = [],
  worldResults = Array(10).fill(null),
  simCompleted = [false, false, false],
  totalCorrect = 0,
  totalAnswered = 0,
  bossesDefeated = 0,
  onUpdateScore,
  onComplete,
}) {
  const [selectedMode, setSelectedMode] = useState('independent');
  const [activeWorld, setActiveWorld] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [correctInSession, setCorrectInSession] = useState(0);
  const [pendingBossWorld, setPendingBossWorld] = useState(null);
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const timerRef = useRef(null);

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const completedWorldsCount = worldResults.filter((r) => r != null && r > 0).length;

  const finishQuizSession = useCallback((finalCorrect, finalLives) => {
    clearInterval(timerRef.current);
    const totalQ = questions.length || 1;
    const starsEarned = calcStars(finalCorrect, totalQ);
    const wonBoss = selectedMode === 'boss' && finalLives > 0 && finalCorrect >= Math.ceil(totalQ * 0.5);

    if (audioEnabled) {
      if (wonBoss) {
        narrate(bossWinNarration(), true);
      } else {
        narrate(worldCompleteNarration(), true);
      }
    }

    onUpdateScore?.({
      worldIdx: activeWorld,
      stars: starsEarned,
      bossWon: wonBoss,
      xpDelta: wonBoss ? XP_REWARDS.BOSS_WIN : starsEarned > 0 ? XP_REWARDS.WORLD_COMPLETE : 0,
    });

    setActiveWorld(null);
    setFeedback(null);
    setSelectedOption(null);
  }, [questions.length, selectedMode, audioEnabled, onUpdateScore, activeWorld]);

  const handleTimeout = useCallback(() => {
    const q = questions[qIdx];
    if (!q) return;
    sounds.wrong();
    onUpdateScore?.({ xpDelta: 0, isCorrect: false, newBadges: [] });
    if (audioEnabled) {
      narrate([WRONG_NARRATIONS[0]], true);
    }
    setFeedback({
      status: 'wrong',
      title: "Time's Up! ⏱️",
      explanation: `60 seconds expired. ${q.explanation}`,
      xpGained: 0,
      badge: null,
    });
  }, [questions, qIdx, onUpdateScore, audioEnabled]);

  useEffect(() => {
    if (activeWorld !== null && selectedMode === 'timed' && !feedback) {
      setTimeLeft(60);
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            handleTimeout();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [activeWorld, selectedMode, qIdx, feedback, handleTimeout]);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      stopNarration();
    };
  }, []);

  const launchWorld = (worldIdx, modeId) => {
    const modeConfig = PRACTICE_MODES.find((m) => m.id === modeId) || PRACTICE_MODES[1];
    const qs = generateModeQuestions(worldIdx, modeConfig.questionCount, {
      excludeHard: modeId === 'guided',
    });
    setQuestions(qs);
    setQIdx(0);
    setSelectedOption(null);
    setFeedback(null);
    setHintLevel(0);
    setCorrectInSession(0);
    setTimeLeft(60);
    setLives(3);
    setActiveWorld(worldIdx);
  };

  const handleWorldClick = (worldIdx) => {
    playClickSound();
    if (selectedMode === 'boss') {
      setPendingBossWorld(worldIdx);
    } else {
      launchWorld(worldIdx, selectedMode);
    }
  };

  const handleOptionSelect = (opt) => {
    if (selectedOption !== null || feedback !== null) return;
    setSelectedOption(opt);

    const q = questions[qIdx];
    const isCorrect = opt === q.correctAnswer;

    if (isCorrect) {
      playCorrectChime();
      const nextCorrect = correctInSession + 1;
      setCorrectInSession(nextCorrect);
      const nextStreak = streak + 1;
      const earnedXP = nextStreak >= 5 ? XP_REWARDS.STREAK_BONUS : XP_REWARDS.CORRECT;

      if (audioEnabled) {
        narrate([CORRECT_NARRATIONS[nextCorrect % CORRECT_NARRATIONS.length]], true);
      }

      const newlyUnlocked = checkBadges({
        totalCorrect: totalCorrect + 1,
        totalAnswered: totalAnswered + 1,
        bestStreak: Math.max(bestStreak, nextStreak),
        simCompleted,
        worldResults,
        bossesDefeated,
        badges,
      });

      onUpdateScore?.({
        xpDelta: earnedXP,
        isCorrect: true,
        newBadges: newlyUnlocked.map((b) => b.id),
      });

      setFeedback({
        status: 'correct',
        title: "Excellent! You've got it! 🎯",
        explanation: q.explanation,
        xpGained: earnedXP,
        badge: newlyUnlocked[0] || null,
      });
    } else {
      sounds.wrong();
      let nextLives = lives;
      if (selectedMode === 'boss') {
        nextLives = Math.max(0, lives - 1);
        setLives(nextLives);
      }

      if (audioEnabled) {
        narrate([WRONG_NARRATIONS[qIdx % WRONG_NARRATIONS.length]], true);
      }

      onUpdateScore?.({ xpDelta: 0, isCorrect: false, newBadges: [] });

      setFeedback({
        status: 'wrong',
        title: nextLives <= 0 && selectedMode === 'boss' ? 'Out of Lives! 💔' : 'Not Quite! 🔍',
        explanation: q.explanation,
        xpGained: 0,
        badge: null,
      });
    }
  };

  const handleNextQuestion = () => {
    playClickSound();
    setFeedback(null);
    setSelectedOption(null);
    setHintLevel(0);

    // Fix: lives was already decremented inside handleOptionSelect — do NOT subtract twice!
    if (selectedMode === 'boss' && lives <= 0) {
      finishQuizSession(correctInSession, lives);
      return;
    }

    if (qIdx < questions.length - 1) {
      setQIdx((i) => i + 1);
    } else {
      finishQuizSession(correctInSession, lives);
    }
  };

  const handleUseHint = () => {
    playClickSound();
    if (hintLevel < 2) {
      const nextHint = hintLevel + 1;
      setHintLevel(nextHint);
      const q = questions[qIdx];
      const text = nextHint === 1 ? q.hint1 : q.hint2;
      if (audioEnabled) {
        narrate(playHintNarration(text), true);
      }
    }
  };

  const currentQ = questions[qIdx];
  const activeWorldObj = activeWorld !== null ? WORLDS[activeWorld] : null;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,56px)-16px)] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 overflow-hidden bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl shadow-2xl backdrop-blur-md">
        {/* Phase Band */}
        <div className="phase-band phase-band--play w-24 h-1.5 bg-emerald-400 rounded-full mb-2 shadow-[0_0_16px_rgba(52,211,153,0.85)] shrink-0" />

        {/* VIEW 1: WORLD MAP & MODE SELECTOR */}
        {activeWorld === null && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            {/* Header & Stats */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2.5 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">🎮</span>
                <div className="text-left">
                  <h2 className="font-display text-emerald-200 text-lg sm:text-2xl font-black leading-tight">
                    Play Fairground Worlds
                  </h2>
                  <span className="text-xs sm:text-sm font-extrabold text-emerald-300">
                    10 Grade 5 Math Worlds · {completedWorldsCount} / 10 Worlds Played
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    playClickSound();
                    setShowBadgesModal(true);
                  }}
                  className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow cursor-pointer hover:border-amber-400 transition"
                >
                  <span>🎖️</span>
                  <span className="font-display font-black text-white text-xs sm:text-sm">
                    {badges.length} Badges
                  </span>
                </button>

                <div className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow">
                  <span className="text-amber-400">⭐</span>
                  <span className="font-display font-black text-white text-xs sm:text-sm">
                    {totalStars} / 30
                  </span>
                </div>

                <button
                  onClick={() => {
                    playClickSound();
                    onComplete?.();
                  }}
                  className="btn-gold text-xs sm:text-sm font-black px-4 py-1.5 shadow-lg cursor-pointer"
                >
                  Reflect 📝 →
                </button>
              </div>
            </div>

            {/* Mode Selector Tabs */}
            <div className="w-full max-w-3xl bg-[#120726]/85 border border-white/15 rounded-2xl p-1.5 mb-2.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
              {PRACTICE_MODES.map((m) => {
                const isActive = selectedMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      playClickSound();
                      setSelectedMode(m.id);
                    }}
                    className={`py-1.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{m.icon}</span>
                    <span className="truncate">{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* 10 Worlds Grid */}
            <div className="w-full flex-1 min-h-0 overflow-y-auto pr-1">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 w-full pb-1">
                {WORLDS.map((w, idx) => {
                  const stars = worldResults[idx] || 0;
                  const hasPlayed = worldResults[idx] != null;

                  return (
                    <button
                      key={w.id}
                      onClick={() => handleWorldClick(idx)}
                      style={{ borderColor: `${w.accent}70` }}
                      className="p-2.5 sm:p-3 rounded-2xl border-2 bg-[#14082c]/95 hover:scale-[1.03] cursor-pointer shadow-lg flex flex-col items-center justify-between text-center transition-all duration-200 min-h-[125px] sm:min-h-[140px]"
                    >
                      <div className="w-full flex items-center justify-between text-[11px] font-bold text-slate-300">
                        <span className="bg-white/10 px-2 py-0.5 rounded-md font-mono">W{idx + 1}</span>
                        <span style={{ color: w.accent }} className="font-extrabold">
                          {hasPlayed ? `${stars}★` : 'OPEN'}
                        </span>
                      </div>

                      <span className="text-3xl sm:text-4xl my-1 drop-shadow-md">{w.emoji}</span>

                      <div className="w-full">
                        <span className="font-display font-extrabold text-white text-xs sm:text-sm leading-tight line-clamp-1 block">
                          {w.name}
                        </span>
                        <span className="text-[10px] text-slate-300 block line-clamp-1 mt-0.5">
                          {selectedMode === 'boss' ? w.boss.name : w.description}
                        </span>
                      </div>

                      <div className="mt-1">
                        {hasPlayed ? (
                          <div className="flex gap-0.5 justify-center text-xs">
                            {[0, 1, 2].map((s) => (
                              <span key={s} className={s < stars ? 'text-amber-400' : 'text-white/20'}>★</span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-emerald-400 text-[11px] font-bold">Play →</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: ACTIVE QUESTION SESSION */}
        {activeWorld !== null && currentQ && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden justify-between">
            {/* Top Quiz Stats Bar */}
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between border-b border-white/10 pb-2 mb-2 gap-2 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    playClickSound();
                    clearInterval(timerRef.current);
                    setActiveWorld(null);
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer"
                >
                  ← Worlds
                </button>
                <span className="font-display font-black text-sm sm:text-base text-white">
                  {activeWorldObj?.emoji} {activeWorldObj?.name}
                </span>
                <span className="text-xs font-bold text-slate-400 hidden sm:inline">
                  ({PRACTICE_MODES.find((m) => m.id === selectedMode)?.name})
                </span>
              </div>

              <div className="flex items-center gap-2">
                {selectedMode === 'boss' && (
                  <div className="flex items-center gap-1 bg-rose-950/70 border border-rose-400/40 px-2.5 py-0.5 rounded-full text-rose-300 text-xs font-bold">
                    <span>{'❤️'.repeat(lives)}{'🖤'.repeat(Math.max(0, 3 - lives))}</span>
                  </div>
                )}

                {selectedMode === 'timed' && (
                  <div
                    className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-black ${
                      timeLeft <= 10
                        ? 'bg-rose-950/80 border-rose-400 text-rose-300 animate-pulse'
                        : 'bg-white/10 border-white/20 text-amber-300'
                    }`}
                  >
                    <span>⏱️</span>
                    <span>{timeLeft}s</span>
                  </div>
                )}

                <div className="flex items-center gap-1 bg-[#14082c]/90 border border-amber-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-amber-300">
                  <span>🔥</span>
                  <span>{streak}</span>
                </div>

                <div className="bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full text-xs font-black text-slate-200">
                  Q {qIdx + 1} / {questions.length}
                </div>

                <div className="hidden sm:flex items-center gap-1 bg-[#14082c]/90 border border-purple-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-purple-200">
                  <span>✨</span>
                  <span>{xp} XP</span>
                </div>
              </div>
            </div>

            {/* Scrollable Question Area if viewport is short */}
            <div className="w-full flex-1 min-h-0 overflow-y-auto flex flex-col items-center justify-center py-1">
              <QuestionCard
                question={currentQ}
                selectedOption={selectedOption}
                onSelectOption={handleOptionSelect}
                showHints={selectedMode === 'guided'}
                hintLevel={hintLevel}
                onUseHint={handleUseHint}
                disabled={selectedOption !== null}
                worldAccent={activeWorldObj?.accent}
              />
            </div>
          </div>
        )}

        {/* Feedback Overlay */}
        {feedback && (
          <FeedbackOverlay
            status={feedback.status}
            title={feedback.title}
            explanation={feedback.explanation}
            xpGained={feedback.xpGained}
            badge={feedback.badge}
            onNext={handleNextQuestion}
            nextLabel={
              (selectedMode === 'boss' && lives <= 0) || qIdx >= questions.length - 1
                ? 'Finish World ✓'
                : 'Next Question →'
            }
          />
        )}

        {/* Boss Battle Modal */}
        {pendingBossWorld !== null && (
          <BossBattleModal
            isOpen={pendingBossWorld !== null}
            boss={WORLDS[pendingBossWorld].boss}
            worldName={WORLDS[pendingBossWorld].name}
            onClose={() => setPendingBossWorld(null)}
            onStart={() => {
              const target = pendingBossWorld;
              setPendingBossWorld(null);
              if (audioEnabled) {
                narrate(bossBattleNarration(), true);
              }
              launchWorld(target, 'boss');
            }}
          />
        )}

        {/* Badges Modal */}
        <BadgesModal
          isOpen={showBadgesModal}
          onClose={() => setShowBadgesModal(false)}
          unlockedBadges={badges}
        />
      </div>
    </div>
  );
}
