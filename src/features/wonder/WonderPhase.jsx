// src/features/wonder/WonderPhase.jsx
import React, { useState, useEffect } from 'react';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import { WONDER_QUESTIONS, WONDER_REACTIONS } from './wonder.constants.js';
import { narrate, stopNarration, playClickSound } from '../../utils/audio.js';
import { wonderNarration } from '../../utils/narration.js';

const TONE_CLASSES = {
  purple: 'bg-purple-950/70 border-purple-400/50 text-purple-200',
  amber:  'bg-amber-950/70 border-amber-400/60 text-amber-300',
  emerald:'bg-emerald-950/70 border-emerald-400/60 text-emerald-300',
  rose:   'bg-rose-950/70 border-rose-400/50 text-rose-300',
  cyan:   'bg-cyan-950/70 border-cyan-400/50 text-cyan-300',
};

export default function WonderPhase({ onComplete, audioEnabled = true }) {
  const [qIdx, setQIdx] = useState(0);
  const [reaction, setReaction] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const wonder = WONDER_QUESTIONS[qIdx];

  useEffect(() => {
    if (audioEnabled) {
      narrate(wonderNarration(qIdx), true);
    }
    return () => stopNarration();
  }, [qIdx, audioEnabled]);

  const handleCycleWonder = (nextIdx) => {
    playClickSound();
    setQIdx(nextIdx);
    setReaction(null);
    setRevealed(false);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,56px)-14px)] overflow-y-auto overflow-x-hidden justify-between gap-2">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder w-24 h-1.5 bg-purple-400 rounded-full shadow-[0_0_16px_rgba(192,132,252,0.8)] shrink-0" />

        {/* Header Row + Mystery Switcher */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl">🔍</span>
            <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
              Phase 1: Wonder &amp; Curiosity
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {WONDER_QUESTIONS.map((w, idx) => (
              <button
                key={w.id}
                onClick={() => handleCycleWonder(idx)}
                className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition cursor-pointer border ${
                  qIdx === idx
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                    : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/20'
                }`}
              >
                {w.emoji} #{idx + 1}
              </button>
            ))}
            <button
              onClick={() => {
                playClickSound();
                narrate(wonderNarration(qIdx), true);
              }}
              className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-purple-900/80 border border-purple-400/40 text-purple-200 hover:bg-purple-800 cursor-pointer transition"
              title="Replay Alice narration"
            >
              🎙️ Hear Alice
            </button>
          </div>
        </div>

        {/* Wonder Question */}
        <div className="shrink-0">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/15 border border-amber-400/40 px-3 py-0.5 rounded-full mb-1">
            {wonder.badge}
          </span>
          <h2 className="font-display font-black text-lg sm:text-2xl md:text-[1.65rem] text-purple-100 max-w-2xl leading-snug">
            {wonder.question}
          </h2>
        </div>

        {/* Feature Visual Breakdown Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2.5 shadow-xl shrink-0">
          <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full">
            {[wonder.visualLeft, wonder.visualMid, wonder.visualRight].map((box, i) => {
              const isAnswerBox = i === 2;
              const hiddenAnswer = isAnswerBox && !revealed;
              return (
                <div
                  key={box.label}
                  onClick={() => {
                    if (isAnswerBox) {
                      playClickSound();
                      setRevealed(true);
                    }
                  }}
                  className={`rounded-2xl p-2 sm:p-3 border-2 flex flex-col items-center justify-center text-center transition ${
                    TONE_CLASSES[box.tone]
                  } ${isAnswerBox && !revealed ? 'cursor-pointer hover:scale-[1.02] ring-2 ring-amber-400/40' : ''}`}
                >
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider opacity-85">
                    {box.label}
                  </span>
                  <span className="font-display font-black text-lg sm:text-2xl text-white my-0.5">
                    {hiddenAnswer ? 'Tap to Peek ?' : box.value}
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold opacity-90">
                    {hiddenAnswer ? 'See the math!' : box.sub}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="text-slate-200 text-xs sm:text-sm max-w-xl leading-relaxed font-semibold">
            {wonder.subtext}
          </p>

          {/* Student Reaction Buttons */}
          <div className="grid grid-cols-3 gap-2 w-full max-w-md">
            {WONDER_REACTIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  playClickSound();
                  setReaction(r.id);
                  setRevealed(true);
                }}
                className={`py-1.5 px-2 rounded-xl border-2 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-display font-extrabold transition cursor-pointer ${
                  reaction === r.id
                    ? 'bg-amber-400/20 border-amber-400 text-amber-200 shadow'
                    : 'bg-white/5 border-white/15 text-slate-200 hover:border-amber-400/40'
                }`}
              >
                <span>{r.icon}</span>
                <span>{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-3.5 py-2 shrink-0 max-w-xl w-full shadow-md">
          <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-base shrink-0">
            🦉
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            <span className="text-amber-300 font-black mr-1">Ollie:</span>
            {wonder.ollieQuote}
          </p>
        </div>

        <button
          onClick={() => {
            playClickSound();
            onComplete();
          }}
          className="btn-gold text-xs sm:text-sm md:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Explore the 3 Fair Quests (Story A, B, C)</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
