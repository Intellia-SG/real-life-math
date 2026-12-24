// src/features/simulate/simulations/BusinessMission.jsx
// Station B: Maya & Theo's Market Stall — Scroll-free layout with larger Grade 5 typography.
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, sounds, narrate } from '../../../utils/audio.js';
import { simFeedbackNarration } from '../../../utils/narration.js';

const MENU_ITEMS = [
  { id: 'lemonade', name: 'Lemonade', price: 3, img: '/assets/sim/food_lemonade.jpg' },
  { id: 'cupcake',  name: 'Cupcake',  price: 4, img: '/assets/sim/food_cupcake.jpg' },
  { id: 'muffin',   name: 'Muffin',   price: 5, img: '/assets/sim/food_muffin.jpg' },
];

const STALL_ROUNDS = [
  {
    id: 'morning-rush',
    mode: 'exact_order',
    badge: 'Round 1 of 3 · Morning Rush Order',
    orderTitle: 'Order #101',
    orderText: 'Pack 3 Lemonades ($3 each) and 2 Cupcakes ($4 each) onto the tray:',
    targetCounts: { lemonade: 3, cupcake: 2, muffin: 0 },
    targetRevenue: 17,
    expenseBreakdown: 'Lemons $7 + Booth $4',
    totalCost: 11,
    hint: '3 × $3 = $9 and 2 × $4 = $8. Revenue = $17. Profit = $17 − $11 = $6!',
    question: 'Revenue is $17 and Cost is $11. Did the stall make a Profit or Loss?',
    options: ['Profit of $6', 'Loss of $6', 'Profit of $17', 'Break Even ($0)'],
    correctAnswer: 'Profit of $6',
  },
  {
    id: 'rainy-afternoon',
    mode: 'exact_order',
    badge: 'Round 2 of 3 · Rainy Afternoon',
    orderTitle: 'Order #102',
    orderText: 'Rain slowed sales! Pack 2 Muffins ($5 each) and 1 Lemonade ($3):',
    targetCounts: { lemonade: 1, cupcake: 0, muffin: 2 },
    targetRevenue: 13,
    expenseBreakdown: 'Baking $10 + Tent $8',
    totalCost: 18,
    hint: '2 × $5 = $10 plus $3 = $13 Revenue. Cost ($18) > Revenue ($13), so Loss = $18 − $13 = $5!',
    question: 'Revenue is $13 and Cost is $18. What is the stall result?',
    options: ['Profit of $5', 'Loss of $5', 'Loss of $13', 'Profit of $31'],
    correctAnswer: 'Loss of $5',
  },
  {
    id: 'party-goal',
    mode: 'hit_revenue',
    badge: 'Round 3 of 3 · Grade 6 Party Goal',
    orderTitle: 'Class Party Order',
    orderText: 'Supply cost is $12. Tap items to build ANY tray worth $24 so you earn a $12 Profit!',
    targetRevenue: 24,
    expenseBreakdown: 'Supplies $8 + Ice $4',
    totalCost: 12,
    hint: 'Try 6 Cupcakes ($24), or 8 Lemonades ($24), or 4 Muffins ($20) + 1 Cupcake ($4) = $24!',
    question: 'Great $24 tray! Subtracting your $12 supply cost, what is your Profit?',
    options: ['Profit of $10', 'Profit of $12', 'Loss of $12', 'Profit of $36'],
    correctAnswer: 'Profit of $12',
  },
];

export default function BusinessMission({ onComplete, isAlreadyDone = false, audioEnabled = true }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [counts, setCounts] = useState({ lemonade: 0, cupcake: 0, muffin: 0 });
  const [trayLocked, setTrayLocked] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const round = STALL_ROUNDS[roundIdx];
  const revenue = MENU_ITEMS.reduce((sum, item) => sum + counts[item.id] * item.price, 0);
  const diff = revenue - round.totalCost;

  const isExactOrderReady =
    round.mode === 'exact_order' &&
    MENU_ITEMS.every((it) => counts[it.id] === round.targetCounts[it.id]);

  const isHitRevenueReady = round.mode === 'hit_revenue' && revenue === round.targetRevenue;
  const trayReady = isExactOrderReady || isHitRevenueReady;
  const quizSolved = quizAnswer === round.correctAnswer;
  const overBudget = round.mode === 'hit_revenue' && revenue > round.targetRevenue;

  const handleAddItem = (itemId) => {
    if (trayLocked) return;
    playClickSound();
    setCounts((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  };

  const handleRemoveItem = (itemId) => {
    if (trayLocked) return;
    playClickSound();
    setCounts((prev) => ({ ...prev, [itemId]: Math.max(0, prev[itemId] - 1) }));
  };

  const handleResetTray = () => {
    if (trayLocked) return;
    playClickSound();
    setCounts({ lemonade: 0, cupcake: 0, muffin: 0 });
  };

  const handleConfirmTray = () => {
    playClickSound();
    if (trayReady) {
      playCorrectChime();
      setTrayLocked(true);
      if (audioEnabled) narrate(simFeedbackNarration('stall_order_right'), true);
    } else {
      sounds.wrong();
    }
  };

  const handleAnswerQuiz = (opt) => {
    playClickSound();
    setQuizAnswer(opt);
    if (opt === round.correctAnswer) {
      playCorrectChime();
      if (audioEnabled) narrate(simFeedbackNarration('stall_round_done'), true);
    } else {
      sounds.wrong();
    }
  };

  const handleNext = () => {
    playClickSound();
    if (roundIdx < STALL_ROUNDS.length - 1) {
      setRoundIdx((r) => r + 1);
      setCounts({ lemonade: 0, cupcake: 0, muffin: 0 });
      setTrayLocked(false);
      setQuizAnswer(null);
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
            💡 {round.hint}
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
          {round.badge}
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

      {/* 2. Customer Order Ticket + Expenses */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3.5 py-2 flex flex-col gap-1 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-black text-cyan-300 uppercase tracking-wider">
            🧾 {round.orderTitle}
          </span>
          <span className="text-xs sm:text-sm font-bold text-rose-300 bg-rose-950/70 border border-rose-400/40 px-2.5 py-0.5 rounded-full">
            Cost: ${round.totalCost} ({round.expenseBreakdown})
          </span>
        </div>
        <p className="text-sm sm:text-base font-extrabold text-slate-100 leading-snug">
          {round.orderText}
        </p>
      </div>

      {/* 3. Illustrated Stall Counter — Click Food Images */}
      <div className="grid grid-cols-3 gap-2.5 shrink-0">
        {MENU_ITEMS.map((item) => {
          const qty = counts[item.id];
          return (
            <div
              key={item.id}
              className={`rounded-2xl border-2 p-2 flex flex-col items-center text-center transition ${
                qty > 0
                  ? 'border-cyan-400 bg-[#1a224d]/90 shadow-md'
                  : 'border-purple-400/30 bg-[#190d3a]/85'
              }`}
            >
              <button
                type="button"
                disabled={trayLocked}
                onClick={() => handleAddItem(item.id)}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-white/15 bg-[#160b36] mb-1 cursor-pointer hover:scale-105 transition disabled:cursor-default disabled:hover:scale-100"
                title={`Tap to add ${item.name} ($${item.price})`}
              >
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              </button>

              <span className="font-display font-black text-sm sm:text-base text-white leading-tight">
                {item.name} <span className="text-amber-300 font-mono">${item.price}</span>
              </span>

              <div className="flex items-center gap-2 mt-1">
                <button
                  type="button"
                  disabled={trayLocked || qty === 0}
                  onClick={() => handleRemoveItem(item.id)}
                  className="w-7 h-7 rounded-lg bg-white/10 hover:bg-rose-500/40 text-white font-black text-sm disabled:opacity-30 cursor-pointer"
                >
                  −
                </button>
                <span className="font-mono font-black text-sm sm:text-base text-cyan-200 min-w-[28px]">
                  ×{qty}
                </span>
                <button
                  type="button"
                  disabled={trayLocked}
                  onClick={() => handleAddItem(item.id)}
                  className="w-7 h-7 rounded-lg bg-cyan-500/30 hover:bg-cyan-500/50 text-white font-black text-sm disabled:opacity-30 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Live Register + Step 2 Question */}
      <div className="bg-[#0e0624] border border-white/15 rounded-2xl p-3 flex flex-col justify-between gap-2 flex-1 min-h-0">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base font-bold shrink-0">
          <span>
            Sales: <strong className="text-emerald-300 font-mono">${revenue}</strong>
          </span>
          <span>
            Cost: <strong className="text-rose-300 font-mono">${round.totalCost}</strong>
          </span>
          <span
            className={`font-mono font-black text-xs sm:text-sm px-3 py-0.5 rounded-full border ${
              diff > 0
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                : diff < 0
                ? 'bg-rose-500/20 text-rose-300 border-rose-400/50'
                : 'bg-amber-500/20 text-amber-300 border-amber-400/50'
            }`}
          >
            {diff > 0 ? `📈 +$${diff} Profit` : diff < 0 ? `📉 -$${Math.abs(diff)} Loss` : '⚖️ $0 Break Even'}
          </span>
        </div>

        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden shrink-0">
          <div
            style={{ width: `${Math.min(100, (revenue / Math.max(round.targetRevenue, round.totalCost, 1)) * 100)}%` }}
            className={`h-full transition-all duration-300 ${
              diff >= 0 ? 'bg-gradient-to-r from-emerald-500 to-cyan-400' : 'bg-gradient-to-r from-rose-500 to-amber-400'
            }`}
          />
        </div>

        {!trayLocked ? (
          <div className="flex items-center justify-between gap-2 my-auto">
            <button
              type="button"
              onClick={handleResetTray}
              className="btn-secondary text-xs sm:text-sm py-1.5 px-4 rounded-full cursor-pointer"
            >
              Clear Tray
            </button>

            {overBudget && (
              <span className="text-xs sm:text-sm font-bold text-rose-300">
                Too high (${revenue}) — hit ${round.targetRevenue}!
              </span>
            )}

            <button
              type="button"
              disabled={!trayReady}
              onClick={handleConfirmTray}
              className="btn-gold font-display font-black text-sm sm:text-base py-2 px-5 rounded-full cursor-pointer disabled:opacity-40"
            >
              {trayReady ? 'Ring Up Tray ✓' : 'Match Order First'}
            </button>
          </div>
        ) : !quizSolved ? (
          <div className="flex flex-col gap-2 my-auto fade-in-up">
            <p className="text-sm sm:text-base font-extrabold text-amber-300">
              Step 2: {round.question}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {round.options.map((opt) => {
                const picked = quizAnswer === opt;
                const isRight = opt === round.correctAnswer;
                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswerQuiz(opt)}
                    className={`py-2 px-2 rounded-xl border-2 text-sm sm:text-base font-black transition cursor-pointer ${
                      picked
                        ? isRight
                          ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                          : 'bg-rose-500/25 border-rose-400 text-rose-200'
                        : 'bg-white/5 border-white/15 text-slate-100 hover:border-cyan-400'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between bg-emerald-950/90 border-2 border-emerald-400/60 rounded-xl px-4 py-2 my-auto fade-in-up">
            <span className="text-sm sm:text-base font-black text-emerald-300">
              ✓ {round.correctAnswer} Verified!
            </span>
            <button
              onClick={handleNext}
              className="btn-gold font-display font-black text-sm sm:text-base py-1.5 px-5 rounded-full cursor-pointer"
            >
              {roundIdx < STALL_ROUNDS.length - 1 ? 'Next Round →' : 'Complete Station B ✓'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
