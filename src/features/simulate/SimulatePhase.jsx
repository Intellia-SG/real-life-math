// src/features/simulate/SimulatePhase.jsx
import React, { useState, useEffect } from 'react';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import { narrate, stopNarration, playClickSound } from '../../utils/audio.js';
import { simStationNarration } from '../../utils/narration.js';
import ShoppingMission from './simulations/ShoppingMission.jsx';
import BusinessMission from './simulations/BusinessMission.jsx';
import SpaceMission from './simulations/SpaceMission.jsx';

const STATIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '🛍️',
    name: 'Station A: Gear Shop',
    sub: 'Discounts, unit prices & change',
    Comp: ShoppingMission,
  },
  {
    id: 1,
    letter: 'B',
    icon: '🧁',
    name: 'Station B: Market Stall',
    sub: 'Orders, costs & profit or loss',
    Comp: BusinessMission,
  },
  {
    id: 2,
    letter: 'C',
    icon: '🚀',
    name: 'Station C: Rocket Pad',
    sub: 'Speed, time, distance & fuel',
    Comp: SpaceMission,
  },
];

export default function SimulatePhase({
  audioEnabled = true,
  onComplete,
  simCompleted = [false, false, false],
  onCompleteStation,
}) {
  const [stationIdx, setStationIdx] = useState(0);

  const currentStation = STATIONS[stationIdx];
  const CurrentComp = currentStation.Comp;

  useEffect(() => {
    if (audioEnabled) {
      narrate(simStationNarration(stationIdx), true);
    }
    return () => stopNarration();
  }, [stationIdx, audioEnabled]);

  const handleStationFinished = () => {
    onCompleteStation?.(stationIdx);
    const nextIncomplete = STATIONS.find((s, i) => i !== stationIdx && !simCompleted[i]);
    if (nextIncomplete) {
      setStationIdx(nextIncomplete.id);
    }
  };

  const handleSelectStation = (i) => {
    playClickSound();
    stopNarration();
    setStationIdx(i);
  };

  const completedCount = simCompleted.filter(Boolean).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      {/* Main Simulation Card — Strictly Scroll-Free Layout */}
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,56px)-14px)] sim-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Cyan Accent Bar */}
        <div className="sim-accent w-20 h-1.5 bg-cyan-400 rounded-full mb-1.5 shadow-[0_0_16px_rgba(56,189,248,0.85)] shrink-0" />

        {/* Card Header Title */}
        <div className="w-full flex items-center justify-between gap-2 mb-2 shrink-0 px-1">
          <div className="w-20 hidden sm:block" />
          <h2 className="sim-title font-display font-black text-lg sm:text-xl md:text-2xl text-white flex items-center justify-center gap-2 text-center">
            <span className="text-xl sm:text-2xl">🧪</span>
            <span>Real-Life Math Lab — 3 Fairground Missions (A, B, C)</span>
          </h2>
          <button
            onClick={() => {
              playClickSound();
              narrate(simStationNarration(stationIdx), true);
            }}
            className="px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold bg-purple-900/80 border border-purple-400/40 text-purple-200 hover:bg-purple-800 cursor-pointer transition shrink-0"
            title="Replay Alice mission instructions"
          >
            🎙️ Alice
          </button>
        </div>

        {/* 2-Column Grid Layout: Zero Scrolling */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 w-full items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Left Column: Station Sidebar Tabs & Play Phase CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 shrink-0 overflow-hidden">
            <div className="flex flex-col gap-2">
              {STATIONS.map((st, i) => {
                const isSelected = stationIdx === i;
                const isDone = simCompleted[i];

                return (
                  <button
                    key={st.id}
                    onClick={() => handleSelectStation(i)}
                    className={`p-2.5 sm:p-3 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                        : isDone
                        ? 'border-emerald-400/50 bg-emerald-950/25 text-emerald-200 hover:border-emerald-400'
                        : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                        }`}
                      >
                        {st.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-black text-sm sm:text-base leading-tight truncate">
                          {st.name}
                        </p>
                        <p className="text-xs sm:text-[13px] font-bold text-slate-300 mt-0.5 truncate">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                    <span className="text-base sm:text-lg shrink-0 ml-1.5">
                      {isDone ? '✅' : isSelected ? '▶' : '🔓'}
                    </span>
                  </button>
                );
              })}

              {/* Progress Counter */}
              <div className="bg-black/30 border border-white/10 rounded-2xl px-3 py-2 text-center mt-0.5">
                <span className="text-xs sm:text-sm font-extrabold text-cyan-300 block">
                  Missions Completed: {completedCount} / 3
                </span>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${(completedCount / 3) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom Left CTA Button */}
            <div className="flex flex-col gap-1 mt-auto pt-1">
              <button
                onClick={() => {
                  playClickSound();
                  onComplete?.();
                }}
                className="btn-gold font-display font-black text-sm sm:text-base py-2.5 px-5 shadow-[0_0_22px_rgba(250,204,21,0.65)] hover:scale-105 transition w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Play Phase!</span>
                <span>→</span>
              </button>
              <span className="text-xs text-emerald-300 font-extrabold text-center leading-tight">
                ✓ Play Unlocked — Play all 10 Grade 6 Worlds
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Station Workspace (Strictly No Scroll) */}
          <div className="sim-right md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 flex flex-col justify-between shadow-inner flex-1 min-h-0 overflow-hidden relative">
            <div className="flex flex-col flex-1 min-h-0 justify-between overflow-hidden">
              {/* Station Workspace Header */}
              <div className="sim-head flex items-center justify-between border-b border-white/15 pb-1.5 mb-2 shrink-0">
                <h3 className="font-display font-black text-base sm:text-lg md:text-xl text-cyan-300 flex items-center gap-2">
                  <span className="text-xl sm:text-2xl">{currentStation.icon}</span>
                  <span>{currentStation.name}</span>
                </h3>
                <span className="font-display font-black text-xs sm:text-sm text-slate-200 bg-white/10 px-3 py-0.5 rounded-full border border-white/15">
                  Section {currentStation.letter} ({stationIdx + 1} of 3)
                </span>
              </div>

              {/* Interactive Station Component — Zero Scroll */}
              <div className="sim-body flex-1 min-h-0 flex flex-col overflow-hidden">
                <CurrentComp
                  key={stationIdx}
                  onComplete={handleStationFinished}
                  isAlreadyDone={simCompleted[stationIdx]}
                  audioEnabled={audioEnabled}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
