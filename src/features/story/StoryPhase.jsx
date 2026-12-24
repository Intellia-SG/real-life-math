// src/features/story/StoryPhase.jsx
import React, { useState, useEffect, useRef } from 'react';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import { narrate, stopNarration, playClickSound } from '../../utils/audio.js';
import { storyNarration } from '../../utils/narration.js';
import { STORY_SLIDES } from './storyScripts/slides.js';

export default function StoryPhase({ audioEnabled = true, onComplete, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [imageError, setImageError] = useState(false);
  const slide = STORY_SLIDES[slideIdx];

  const slideChangeRef = useRef(onSlideChange);
  slideChangeRef.current = onSlideChange;

  useEffect(() => {
    if (slideChangeRef.current) {
      slideChangeRef.current(slideIdx + 1, STORY_SLIDES.length);
    }
    setImageError(false);
  }, [slideIdx]);

  useEffect(() => {
    if (audioEnabled) {
      narrate(storyNarration(slideIdx), true);
    }
    return () => stopNarration();
  }, [slideIdx, audioEnabled]);

  const goNext = () => {
    playClickSound();
    if (slideIdx < STORY_SLIDES.length - 1) {
      setSlideIdx((i) => i + 1);
    } else {
      onComplete?.();
    }
  };

  const goPrev = () => {
    playClickSound();
    if (slideIdx > 0) setSlideIdx((i) => i - 1);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full">
      <FloatingSymbols />

      {/* Main Story Glass Card — Matching Grade 8 reference layout, strictly 3 Sections (A, B, C) */}
      <div className="w-full max-w-5xl max-h-[calc(100dvh-var(--header-h,56px)-18px)] h-full bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col justify-between fade-in-up z-20 my-auto overflow-hidden">
        {/* Top Header Row: Section Counter & Title */}
        <div className="w-full flex items-center justify-between border-b border-white/15 pb-2.5 shrink-0 gap-2">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <span className="text-amber-400 text-xs sm:text-base font-black uppercase tracking-wider shrink-0">
              Section {slide.section} ({slide.panel} of {STORY_SLIDES.length})
            </span>
            <span className="text-white/30 hidden sm:inline">•</span>
            <span className="text-purple-300 text-xs sm:text-base font-extrabold truncate">
              Grade 5 School Fair Math Challenge
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                playClickSound();
                narrate(storyNarration(slideIdx), true);
              }}
              className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-purple-900/80 border border-purple-400/40 text-purple-200 hover:bg-purple-800 cursor-pointer transition hidden sm:inline-flex items-center gap-1"
              title="Replay Alice narration"
            >
              <span>🎙️</span>
              <span>Alice</span>
            </button>
            {STORY_SLIDES.map((s, i) => (
              <button
                key={s.section}
                onClick={() => {
                  playClickSound();
                  setSlideIdx(i);
                }}
                className={`h-7 px-2.5 rounded-full text-xs font-black transition-all cursor-pointer flex items-center justify-center ${
                  i === slideIdx
                    ? 'bg-amber-400 text-slate-950 shadow-[0_0_12px_rgba(250,204,21,0.7)]'
                    : 'bg-white/15 text-slate-200 hover:bg-white/30'
                }`}
                title={`Go to Section ${s.section}`}
              >
                {s.section}
              </button>
            ))}
          </div>
        </div>

        {/* Middle Two-Column Body Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-stretch flex-1 min-h-0 py-2.5 overflow-hidden">
          {/* Left Column: Graphic / Illustration Container + Character Bubble */}
          <div className="md:col-span-5 flex flex-col h-full justify-between gap-2.5 overflow-hidden min-h-0">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 w-full aspect-[16/10] bg-black/40 flex items-center justify-center shrink-0 my-auto">
              {!imageError ? (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.imageAlt || slide.title}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center rounded-2xl hover:scale-105 transition-transform duration-700 ease-out"
                />
              ) : (
                <div
                  style={{ backgroundColor: slide.imageBg || '#1e0e45' }}
                  className="w-full h-full flex flex-col items-center justify-center p-4 text-center select-none"
                >
                  <span className="text-5xl sm:text-6xl mb-2 drop-shadow-lg animate-bounce">
                    {slide.imageEmoji}
                  </span>
                  <span className="font-display font-black text-lg sm:text-xl text-amber-300">
                    {slide.title}
                  </span>
                  <span className="text-xs text-slate-300 mt-1">
                    Section {slide.section}
                  </span>
                </div>
              )}
            </div>

            {/* Character Dialogue Bubble */}
            <div className="w-full bg-[#1e0e45]/95 border-2 border-amber-400/50 rounded-2xl px-3.5 py-2.5 flex items-center gap-3 backdrop-blur-md shadow-lg shrink-0">
              <span className="text-2xl sm:text-3xl shrink-0">{slide.characterEmoji}</span>
              <div className="text-left flex-1 min-w-0">
                <span className="text-xs font-mono font-black text-amber-400 block tracking-wider uppercase mb-0.5">
                  {slide.character}:
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-amber-100 leading-snug block">
                  &ldquo;{slide.bubble}&rdquo;
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Typography & Takeaway Pill */}
          <div className="md:col-span-7 flex flex-col justify-between h-full gap-3 overflow-y-auto pr-1 min-h-0">
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="font-display font-black text-xl sm:text-3xl md:text-[2rem] text-amber-300 leading-tight mb-2.5 drop-shadow-[0_2px_12px_rgba(250,204,21,0.3)]">
                {slide.title}
              </h2>

              <p className="text-slate-100 text-sm sm:text-base md:text-[1.08rem] lg:text-[1.14rem] leading-relaxed font-bold tracking-normal">
                {slide.text}
              </p>
            </div>

            {/* Pull-Quote Sparkle Pill */}
            <div className="w-full bg-[#200f48]/90 border-2 border-amber-400/60 rounded-2xl px-4 py-2.5 text-center text-amber-300 font-display font-black text-xs sm:text-sm md:text-base flex items-center justify-center gap-2 shadow-xl shrink-0">
              <span className="text-base sm:text-lg shrink-0">✨</span>
              <span className="leading-snug">{slide.highlight}</span>
              <span className="text-base sm:text-lg shrink-0">✨</span>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Buttons Row */}
        <div className="w-full flex items-center justify-between pt-2.5 border-t border-white/15 shrink-0 gap-2">
          <button
            onClick={goPrev}
            disabled={slideIdx === 0}
            className="btn-secondary text-xs sm:text-base font-extrabold px-4 sm:px-6 py-2 sm:py-2.5 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
          >
            ← Back
          </button>

          <span className="text-xs sm:text-sm font-extrabold text-slate-300 hidden sm:inline truncate">
            Section {slide.section}: <strong className="text-white">{slide.title.replace(/^Section [A-C]:\s*/, '')}</strong>
          </span>

          <button
            onClick={goNext}
            className="btn-gold font-display font-black text-xs sm:text-base px-5 sm:px-7 py-2 sm:py-2.5 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.6)] hover:scale-105 transition cursor-pointer flex items-center gap-2"
          >
            <span>
              {slideIdx === STORY_SLIDES.length - 1 ? 'Enter Simulation Lab 🧪' : `Next: Section ${STORY_SLIDES[slideIdx + 1].section}`}
            </span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
