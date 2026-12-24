// src/features/reflect/ReflectPhase.jsx
import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import { WORLDS } from '../../config/worlds.config.js';
import { narrate, stopNarration, playClickSound, playCorrectChime, sounds } from '../../utils/audio.js';
import { reflectNarration, celebrationNarration } from '../../utils/narration.js';

const RECAP_QUESTIONS = [
  {
    id: 'recap-1',
    prompt: 'A $60 backpack is 25% off. How do you find the final sale price?',
    options: [
      { text: 'Find 25% of $60 ($15), then subtract $15 from $60 to get $45.', correct: true },
      { text: 'Add 25 to $60 to get $85.', correct: false },
      { text: 'Pay only $15 because 25% is the final price.', correct: false },
      { text: 'Multiply $60 by 25 to get $1,500.', correct: false },
    ],
    explanation: 'Discount = Percent × Original Price ($15). Sale Price = Original Price − Discount ($60 − $15 = $45).',
  },
  {
    id: 'recap-2',
    prompt: 'Your lemonade stall earns $28 in sales, and supplies + booth fees cost $19. What happened?',
    options: [
      { text: 'You made a $9 Profit because Revenue ($28) is greater than Cost ($19).', correct: true },
      { text: 'You made a $9 Loss because you spent $19.', correct: false },
      { text: 'You earned $47 Profit by adding sales and costs.', correct: false },
      { text: 'You broke even with $0.', correct: false },
    ],
    explanation: 'Profit = Total Revenue − Total Cost = $28 − $19 = $9 profit!',
  },
  {
    id: 'recap-3',
    prompt: 'A rocket needs to travel 240 km at a speed of 60 km/h. How many hours will the trip take?',
    options: [
      { text: '4 hours, because Time = Distance ÷ Speed (240 ÷ 60 = 4).', correct: true },
      { text: '180 hours, because 240 − 60 = 180.', correct: false },
      { text: '300 hours, because 240 + 60 = 300.', correct: false },
      { text: '2 hours, because 240 ÷ 120 = 2.', correct: false },
    ],
    explanation: 'Since Distance = Speed × Time, Time = Distance ÷ Speed = 240 ÷ 60 = 4 hours.',
  },
];

export function ReflectPhase({
  xp = 0,
  stars = 0,
  bestStreak = 0,
  worldResults = Array(10).fill(null),
  audioEnabled = true,
  onComplete,
}) {
  const [recapIdx, setRecapIdx] = useState(0);
  const [recapAnswers, setRecapAnswers] = useState({});
  const [recapCompleted, setRecapCompleted] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const [recapFeedback, setRecapFeedback] = useState(null);

  const minLength = 10;
  const currentRecapQ = RECAP_QUESTIONS[recapIdx];

  useEffect(() => {
    if (audioEnabled) {
      narrate(reflectNarration(), true);
    }
    return () => stopNarration();
  }, [audioEnabled]);

  const handleRecapSelect = (opt) => {
    playClickSound();
    const isCorrect = opt.correct;
    setRecapAnswers((prev) => ({ ...prev, [currentRecapQ.id]: opt.text }));

    if (isCorrect) {
      playCorrectChime();
      setRecapFeedback({ status: 'correct', text: currentRecapQ.explanation });
    } else {
      sounds.wrong();
      setRecapFeedback({ status: 'wrong', text: `Tip: ${currentRecapQ.explanation}` });
    }
  };

  const handleNextRecap = () => {
    playClickSound();
    setRecapFeedback(null);
    if (recapIdx < RECAP_QUESTIONS.length - 1) {
      setRecapIdx((i) => i + 1);
    } else {
      setRecapCompleted(true);
    }
  };

  const handleSubmit = () => {
    playCorrectChime();
    try {
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
    } catch {
      // ignore
    }
    onComplete?.();
  };

  const charCount = reflectionText.trim().length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full">
      <FloatingSymbols />

      <div className="w-full max-w-4xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] reflect-card bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto">
        <div className="phase-band phase-band--reflect w-24 h-1.5 bg-indigo-400 rounded-full mb-2 shadow-[0_0_16px_rgba(129,140,248,0.85)] shrink-0" />

        <div className="w-full flex items-center justify-between mb-3 shrink-0">
          <div className="w-16 hidden sm:block" />
          <h2 className="font-display font-black text-xl sm:text-3xl text-white flex items-center gap-2 text-center">
            <span className="text-2xl sm:text-3xl">🏆</span>
            <span>Real-Life Math Debrief &amp; Scorecard</span>
          </h2>
          <button
            onClick={() => {
              playClickSound();
              narrate(reflectNarration(), true);
            }}
            className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-purple-900/80 border border-purple-400/40 text-purple-200 hover:bg-purple-800 cursor-pointer transition shrink-0"
          >
            🎙️ Alice
          </button>
        </div>

        {/* PART 1: 3-QUESTION RECAP QUIZ */}
        {!recapCompleted && currentRecapQ && (
          <div className="w-full bg-[#1e1044]/95 border-2 border-purple-400/40 rounded-2xl p-4 flex flex-col items-center gap-3 mb-2 shrink-0 fade-in-up">
            <div className="w-full flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider">
                📝 Grade 5 Concept Recap (Question {recapIdx + 1} of {RECAP_QUESTIONS.length})
              </span>
              <span className="text-xs sm:text-sm text-slate-300 font-bold">
                Discounts · Profit &amp; Loss · Speed &amp; Distance
              </span>
            </div>

            <p className="font-display font-black text-base sm:text-xl text-white text-center leading-snug">
              {currentRecapQ.prompt}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
              {currentRecapQ.options.map((opt, oi) => {
                const isSelected = recapAnswers[currentRecapQ.id] === opt.text;
                const isCorrect = opt.correct;
                const showResult = isSelected && recapFeedback;

                return (
                  <button
                    key={oi}
                    onClick={() => handleRecapSelect(opt)}
                    className={`p-3 rounded-xl border-2 font-display text-xs sm:text-sm text-left transition cursor-pointer flex items-center justify-between ${
                      showResult
                        ? isCorrect
                          ? 'border-emerald-400 bg-emerald-950/80 text-white'
                          : 'border-rose-400 bg-rose-950/80 text-white'
                        : isSelected
                        ? 'border-amber-400 bg-[#32175c] text-white'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400'
                    }`}
                  >
                    <span className="flex-1 font-bold">{opt.text}</span>
                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-mono ml-2 shrink-0">
                      {String.fromCharCode(65 + oi)}
                    </span>
                  </button>
                );
              })}
            </div>

            {recapFeedback && (
              <div className="w-full flex flex-col sm:flex-row items-center justify-between mt-1 gap-2 bg-black/30 rounded-xl p-3">
                <span
                  className={`text-xs sm:text-sm font-extrabold text-left ${
                    recapFeedback.status === 'correct' ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {recapFeedback.text}
                </span>
                <button
                  onClick={handleNextRecap}
                  className="btn-gold text-xs sm:text-sm font-black py-2 px-5 rounded-full shrink-0 cursor-pointer shadow-lg hover:scale-105 transition"
                >
                  {recapIdx < RECAP_QUESTIONS.length - 1 ? 'Next Question →' : 'View Scorecard ✓'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* PART 2: SCORECARD & REFLECTION */}
        {recapCompleted && (
          <div className="w-full flex flex-col items-center fade-in-up">
            <div className="grid grid-cols-3 gap-3 w-full mb-3 shrink-0">
              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl mb-0.5">✨</span>
                <span className="font-display font-black text-xl sm:text-3xl text-amber-400">{xp}</span>
                <span className="text-xs font-black text-slate-200">Total XP</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl mb-0.5">⭐</span>
                <span className="font-display font-black text-xl sm:text-3xl text-amber-400">{stars} / 30</span>
                <span className="text-xs font-black text-slate-200">Stars</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl mb-0.5">🔥</span>
                <span className="font-display font-black text-xl sm:text-3xl text-amber-400">{bestStreak}</span>
                <span className="text-xs font-black text-slate-200">Best Streak</span>
              </div>
            </div>

            <div className="w-full flex flex-col items-center mb-3 shrink-0">
              <span className="text-xs font-black text-amber-400 tracking-wider uppercase mb-1.5">
                FAIRGROUND WORLD RESULTS
              </span>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 w-full">
                {WORLDS.map((w, idx) => {
                  const res = worldResults[idx];
                  return (
                    <div
                      key={w.id}
                      className="bg-[#1a0e42]/80 border border-purple-400/30 rounded-xl p-1.5 flex flex-col items-center justify-between text-center min-h-[46px]"
                    >
                      <span className="text-[11px] font-black text-slate-300">W{idx + 1}</span>
                      <span className="text-xs font-black text-amber-400 mt-0.5">
                        {res != null && res > 0 ? `${res}★` : '—'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="w-full flex items-start gap-3 mb-4 shrink-0">
              <div className="w-12 h-12 rounded-full bg-[#1e0e4a] border-2 border-amber-400 flex items-center justify-center text-2xl shadow-lg shrink-0 mt-1">
                🦉
              </div>

              <div className="flex-1 flex flex-col text-left">
                <h3 className="font-display font-black text-sm sm:text-base text-white mb-1.5 leading-tight">
                  Tell Ollie the Owl: Which real-life math skill (shopping discounts, market profit, or rocket speed) helps you most in everyday life, and why?
                </h3>

                <div className="w-full bg-[#0e0626] border-2 border-purple-400/40 rounded-2xl p-2.5 flex flex-col shadow-inner">
                  <textarea
                    rows="2"
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                    placeholder="Dear Ollie, I can use real-life math when..."
                    className="w-full bg-transparent text-sm sm:text-base font-bold text-white placeholder-slate-400 outline-none resize-none font-sans"
                  />
                  <div className="text-xs font-black text-slate-300 text-right mt-1">
                    {charCount} / {minLength} min characters
                  </div>
                </div>
              </div>
            </div>

            <button
              disabled={charCount < minLength}
              onClick={handleSubmit}
              className="btn-gold font-display font-black text-sm sm:text-lg px-8 py-2.5 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              Complete Real-Life Math Quest! 🎖️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function CelebrationScreen({ xp, stars, bestStreak, audioEnabled = true, onRestart }) {
  useEffect(() => {
    if (audioEnabled) {
      narrate(celebrationNarration(), true);
    }
    try {
      confetti({ particleCount: 160, spread: 90, origin: { y: 0.5 } });
    } catch {
      // ignore
    }
    return () => stopNarration();
  }, [audioEnabled]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-20 bg-[#0c0424]">
      <FloatingSymbols />

      <div className="w-full max-w-md glass-card flex flex-col items-center text-center fade-in-up z-30 my-auto py-6 px-6 border-2 border-amber-400/50 rounded-3xl bg-[#160a36]/95 shadow-2xl">
        <span className="text-6xl mb-2 animate-bounce">🏆🦉</span>

        <div className="bg-[#1c0d38] border border-amber-400/40 text-amber-300 text-xs font-bold px-4 py-1 rounded-full mb-2">
          Grade 5 Real-Life Math Mastered!
        </div>

        <h1 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">
          Real-Life Math Champion!
        </h1>

        <p className="text-slate-300 text-xs sm:text-sm mb-4 leading-relaxed font-extrabold">
          Congratulations! You mastered percent discounts, unit prices, profit &amp; loss, ratios, and speed-distance-time across Maya &amp; Theo&apos;s School Fair Quest!
        </p>

        <div className="grid grid-cols-3 gap-2.5 w-full mb-5">
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2.5 text-center">
            <span className="text-[10px] text-slate-400 font-bold block">TOTAL XP</span>
            <span className="font-display font-black text-xl text-amber-300">{xp}</span>
          </div>
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2.5 text-center">
            <span className="text-[10px] text-slate-400 font-bold block">STARS</span>
            <span className="font-display font-black text-xl text-amber-300">{stars} / 30</span>
          </div>
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2.5 text-center">
            <span className="text-[10px] text-slate-400 font-bold block">STREAK</span>
            <span className="font-display font-black text-xl text-amber-300">{bestStreak}</span>
          </div>
        </div>

        <button
          onClick={() => {
            playClickSound();
            onRestart?.();
          }}
          className="btn-gold font-display font-black text-base py-3 px-8 rounded-full shadow-xl hover:scale-105 transition cursor-pointer"
        >
          Play Quest Again 🚀
        </button>
      </div>
    </div>
  );
}

export default ReflectPhase;
