// src/features/simulate/simulations/SpaceMission.jsx
// Station C: Rocket Launchpad Control — Scroll-free layout with larger Grade 5 typography.
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { playClickSound, playCorrectChime, sounds, narrate } from '../../../utils/audio.js';
import { simFeedbackNarration } from '../../../utils/narration.js';

const SPACE_MISSIONS = [
  {
    id: 'balloon',
    badge: 'Launch 1 of 3 · Match Target Distance',
    targetId: 'balloon',
    targetName: 'Weather Balloon',
    targetDistance: 120,
    prompt: 'Tap Weather Balloon (120 km) below, then pick Speed & Hours so Speed × Time = 120 km!',
    hint: 'Factor pairs that make 120: 40 × 3 = 120, 30 × 4 = 120, or 60 × 2 = 120!',
    speedOptions: [30, 40, 50, 60],
    timeOptions: [2, 3, 4],
    lockedSpeed: null,
    lockedTime: null,
  },
  {
    id: 'satellite',
    badge: 'Launch 2 of 3 · Find Flight Time',
    targetId: 'satellite',
    targetName: 'Orbit Satellite',
    targetDistance: 240,
    prompt: 'Tap Orbit Satellite (240 km). Speed is locked at 60 km/h — how many hours do you need?',
    hint: 'Time = Distance ÷ Speed. Divide 240 ÷ 60 = 4 hours!',
    speedOptions: [60],
    timeOptions: [2, 3, 4, 5],
    lockedSpeed: 60,
    lockedTime: null,
  },
  {
    id: 'moon',
    badge: 'Launch 3 of 3 · Find Rocket Speed',
    targetId: 'moon',
    targetName: 'Moon Relay',
    targetDistance: 300,
    prompt: 'Tap Moon Relay (300 km). Launch window is 5 hours — pick the exact Speed needed!',
    hint: 'Speed = Distance ÷ Time. Divide 300 ÷ 5 = 60 km/h!',
    speedOptions: [45, 50, 60, 75],
    timeOptions: [5],
    lockedSpeed: null,
    lockedTime: 5,
  },
];

const DESTINATIONS = [
  { id: 'balloon',   name: 'Weather Balloon', dist: 120, img: '/assets/sim/space_balloon.jpg' },
  { id: 'satellite', name: 'Orbit Satellite', dist: 240, img: '/assets/sim/space_satellite.jpg' },
  { id: 'moon',      name: 'Moon Relay',      dist: 300, img: '/assets/sim/space_moon_relay.jpg' },
];

export default function SpaceMission({ onComplete, isAlreadyDone = false, audioEnabled = true }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const mission = SPACE_MISSIONS[roundIdx];

  const [selectedTarget, setSelectedTarget] = useState(null);
  const [wrongTargetMsg, setWrongTargetMsg] = useState('');
  const [speed, setSpeed] = useState(mission.lockedSpeed);
  const [time, setTime] = useState(mission.lockedTime);
  const [fuelCells, setFuelCells] = useState(0);
  const [launched, setLaunched] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const targetSelected = selectedTarget === mission.targetId;
  const computedDistance = (speed || 0) * (time || 0);
  const trajectoryMatches = speed !== null && time !== null && computedDistance === mission.targetDistance;
  const fuelMatches = time !== null && fuelCells === time;
  const readyToLaunch = targetSelected && trajectoryMatches && fuelMatches;

  const handleSelectTarget = (dest) => {
    if (launched) return;
    playClickSound();
    if (dest.id === mission.targetId) {
      setSelectedTarget(dest.id);
      setWrongTargetMsg('');
      playCorrectChime();
    } else {
      sounds.wrong();
      setWrongTargetMsg(`We need ${mission.targetName} (${mission.targetDistance} km) for this launch, not ${dest.name}.`);
    }
  };

  const handlePickSpeed = (s) => {
    if (launched) return;
    playClickSound();
    setSpeed(s);
  };

  const handlePickTime = (t) => {
    if (launched) return;
    playClickSound();
    setTime(t);
    setFuelCells(0);
  };

  const handleLaunch = () => {
    if (!readyToLaunch || launched) return;
    playCorrectChime();
    setLaunched(true);
    if (audioEnabled) narrate(simFeedbackNarration('space_launch'), true);
  };

  const handleNext = () => {
    playClickSound();
    if (roundIdx < SPACE_MISSIONS.length - 1) {
      const nextIdx = roundIdx + 1;
      const nextM = SPACE_MISSIONS[nextIdx];
      setRoundIdx(nextIdx);
      setSelectedTarget(null);
      setWrongTargetMsg('');
      setSpeed(nextM.lockedSpeed);
      setTime(nextM.lockedTime);
      setFuelCells(0);
      setLaunched(false);
      setShowHint(false);
    } else {
      if (audioEnabled) narrate(simFeedbackNarration('station_complete'), true);
      onComplete?.();
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden relative">
      {/* Floating Hint Overlay */}
      {showHint && (
        <div className="absolute inset-x-2 top-11 z-30 bg-[#1e1042]/95 border-2 border-amber-400 rounded-2xl p-3.5 shadow-2xl flex items-center justify-between gap-3 fade-in-up">
          <p className="text-sm sm:text-base font-bold text-amber-200 leading-snug">
            💡 {mission.hint}
          </p>
          <button
            onClick={() => setShowHint(false)}
            className="btn-gold text-xs sm:text-sm py-1.5 px-4 rounded-full shrink-0 cursor-pointer"
          >
            Got it ✓
          </button>
        </div>
      )}

      {/* 1. Header Strip */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3.5 py-1.5 flex items-center justify-between gap-2 shrink-0">
        <span className="font-display font-black text-sm sm:text-base text-amber-300">
          {mission.badge}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClickSound();
              setShowHint((h) => !h);
            }}
            className="text-xs sm:text-sm font-extrabold px-3 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 hover:bg-amber-400/25 cursor-pointer transition"
          >
            💡 {showHint ? 'Hide Hint' : 'Hint'}
          </button>
          {isAlreadyDone && (
            <span className="text-xs sm:text-sm font-black text-emerald-300 bg-emerald-950/70 px-2.5 py-0.5 rounded-full border border-emerald-400/40">
              ✓ Done
            </span>
          )}
        </div>
      </div>

      {/* 2. Mission Brief */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3.5 py-2 shrink-0">
        <p className="text-sm sm:text-base font-extrabold text-slate-100 leading-snug">
          {mission.prompt}
        </p>
      </div>

      {/* 3. 3 Selectable Space Destination Targets */}
      <div className="grid grid-cols-3 gap-2.5 shrink-0">
        {DESTINATIONS.map((dest) => {
          const isPicked = selectedTarget === dest.id;
          return (
            <button
              key={dest.id}
              disabled={targetSelected}
              onClick={() => handleSelectTarget(dest)}
              className={`rounded-2xl border-2 p-2 flex flex-col items-center text-center transition cursor-pointer ${
                isPicked
                  ? 'border-emerald-400 bg-emerald-950/45 shadow-[0_0_16px_rgba(52,211,153,0.4)]'
                  : targetSelected
                  ? 'border-white/10 bg-[#120728]/50 opacity-50 cursor-default'
                  : 'border-purple-400/30 bg-[#190d3a]/90 hover:border-cyan-400 hover:scale-[1.02]'
              }`}
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-white/15 bg-[#160b36] mb-1">
                <img src={dest.img} alt={dest.name} className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-black text-sm sm:text-base text-white leading-tight truncate w-full">
                {dest.name}
              </span>
              <span className="font-mono font-black text-xs sm:text-sm text-cyan-300 mt-0.5">
                {dest.dist} km
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Target Prompt or Flight Controls */}
      {!targetSelected ? (
        <div className="bg-[#0e0624]/80 border border-white/15 rounded-2xl px-4 py-3 flex items-center justify-center text-center flex-1 min-h-0">
          <p className={`text-sm sm:text-base font-bold ${wrongTargetMsg ? 'text-rose-300' : 'text-slate-300'}`}>
            {wrongTargetMsg ? `⚠️ ${wrongTargetMsg}` : `👆 Tap ${mission.targetName} (${mission.targetDistance} km) above to lock in your flight target!`}
          </p>
        </div>
      ) : (
        <div className="bg-[#0e0624] border-2 border-cyan-400/40 rounded-2xl p-2.5 sm:p-3 flex flex-col justify-between gap-2 flex-1 min-h-0 fade-in-up">
          {/* Animated Flight Track */}
          <div className="bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 relative overflow-hidden shrink-0">
            <div className="flex justify-between items-center text-xs sm:text-sm font-bold mb-1.5">
              <span>🌍 Launchpad (0 km)</span>
              <span className="text-cyan-300 font-mono">Target: {mission.targetDistance} km</span>
            </div>
            <div className="w-full h-2 bg-white/15 rounded-full relative">
              <motion.div
                animate={{ left: launched ? '92%' : '4%' }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                className="absolute -top-3 text-xl"
                style={{ transform: 'translateX(-50%)' }}
              >
                🚀
              </motion.div>
            </div>
          </div>

          {/* Speed & Time Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 shrink-0">
            <div>
              <span className="text-xs sm:text-sm font-bold text-slate-300 block mb-1">
                1. Rocket Speed (km/h):
              </span>
              <div className="flex gap-1.5">
                {mission.speedOptions.map((s) => (
                  <button
                    key={s}
                    disabled={launched || mission.lockedSpeed !== null}
                    onClick={() => handlePickSpeed(s)}
                    className={`flex-1 py-1.5 px-2 rounded-xl border-2 text-xs sm:text-sm font-black transition cursor-pointer ${
                      speed === s
                        ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                        : 'bg-white/5 border-white/15 text-slate-100 hover:border-cyan-400'
                    } disabled:cursor-default`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs sm:text-sm font-bold text-slate-300 block mb-1">
                2. Flight Hours:
              </span>
              <div className="flex gap-1.5">
                {mission.timeOptions.map((t) => (
                  <button
                    key={t}
                    disabled={launched || mission.lockedTime !== null}
                    onClick={() => handlePickTime(t)}
                    className={`flex-1 py-1.5 px-2 rounded-xl border-2 text-xs sm:text-sm font-black transition cursor-pointer ${
                      time === t
                        ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                        : 'bg-white/5 border-white/15 text-slate-100 hover:border-amber-400'
                    } disabled:cursor-default`}
                  >
                    {t} h
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Equation & Fuel Cell Loader */}
          <div className="bg-black/35 border border-white/10 rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="text-xs sm:text-sm font-mono font-bold">
              {speed !== null && time !== null ? (
                <span className={trajectoryMatches ? 'text-emerald-300' : 'text-rose-300'}>
                  {speed} km/h × {time} h = <strong>{computedDistance} km</strong>{' '}
                  {trajectoryMatches ? '✓ Matches!' : `(Need ${mission.targetDistance} km)`}
                </span>
              ) : (
                <span className="text-slate-300">Distance = Speed × Time</span>
              )}
            </div>

            {trajectoryMatches && (
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm font-bold text-amber-300">
                  3. Fuel ({fuelCells}/{time}):
                </span>
                <div className="flex gap-1">
                  {Array.from({ length: time }).map((_, idx) => {
                    const filled = idx < fuelCells;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={launched}
                        onClick={() => {
                          playClickSound();
                          setFuelCells(idx + 1);
                        }}
                        className={`w-7 h-7 rounded-lg border text-sm flex items-center justify-center cursor-pointer transition ${
                          filled
                            ? 'bg-amber-400 text-slate-950 border-amber-300 font-black'
                            : 'bg-white/10 border-white/25 text-slate-300 hover:border-amber-400'
                        }`}
                      >
                        ⚡
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Launch / Next */}
          {!launched ? (
            <button
              type="button"
              disabled={!readyToLaunch}
              onClick={handleLaunch}
              className="btn-gold font-display font-black text-sm sm:text-base py-2 px-6 rounded-full w-full cursor-pointer disabled:opacity-40 shrink-0"
            >
              {readyToLaunch
                ? 'IGNITE ENGINES & LAUNCH 🚀'
                : !trajectoryMatches
                ? `Match ${mission.targetDistance} km First`
                : `Tap all ${time} Fuel Cells (⚡) to Launch`}
            </button>
          ) : (
            <div className="w-full flex items-center justify-between bg-emerald-950/90 border-2 border-emerald-400/60 rounded-xl px-4 py-1.5 fade-in-up shrink-0">
              <span className="text-sm sm:text-base font-black text-emerald-300">
                🎉 Touchdown at {mission.targetName} ({mission.targetDistance} km)!
              </span>
              <button
                onClick={handleNext}
                className="btn-gold font-display font-black text-sm sm:text-base py-1.5 px-5 rounded-full cursor-pointer shrink-0"
              >
                {roundIdx < SPACE_MISSIONS.length - 1 ? 'Next Launch →' : 'Complete Station C ✓'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
