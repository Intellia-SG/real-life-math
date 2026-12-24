// src/features/simulate/simulations/ShoppingMission.jsx
// Station A: Fairground Gear Shop — Scroll-free layout with larger Grade 5 typography.
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, sounds, narrate } from '../../../utils/audio.js';
import { simFeedbackNarration } from '../../../utils/narration.js';

const SHOP_ROUNDS = [
  {
    id: 'discount-shelf',
    badge: 'Round 1 of 3 · Percent Discount & Change',
    prompt: 'Maya wants the item on the fair shelf that saves her $15! Tap the matching item image:',
    hint: '10% of $20 = $2, 50% of $40 = $20, and 25% (one quarter) of $60 = $15!',
    type: 'select_discount',
    items: [
      { id: 'cap', name: 'Cosmic Cap', img: '/assets/sim/item_cap.jpg', price: 20, pct: 10, save: 2, sale: 18 },
      { id: 'backpack', name: 'Adventure Backpack', img: '/assets/sim/item_backpack.jpg', price: 60, pct: 25, save: 15, sale: 45 },
      { id: 'sneakers', name: 'High-Top Sneakers', img: '/assets/sim/item_sneakers.jpg', price: 40, pct: 50, save: 20, sale: 20 },
    ],
    correctItemId: 'backpack',
    saleQuestion: 'Step 2: Backpack is $60 with $15 off (25%). What is the final sale price?',
    saleOptions: ['$35', '$45', '$50', '$75'],
    correctSale: '$45',
    changeQuestion: 'Step 3: Maya pays with a $50 bill. How much change does she get?',
    changeOptions: ['$5', '$10', '$15', '$25'],
    correctChange: '$5',
  },
  {
    id: 'better-buy',
    badge: 'Round 2 of 3 · Unit Price Better Buy',
    prompt: 'Theo wants Cosmic Caps for his club. Tap the bundle image with the BETTER BUY (cheaper per cap):',
    hint: 'Divide Total Price ÷ Number of Caps! 3-Pack: $18 ÷ 3 = $6 each. 4-Pack: $20 ÷ 4 = $5 each.',
    type: 'better_buy',
    items: [
      { id: 'pack3', name: '3-Pack Caps', badge: 'Pack of 3', img: '/assets/sim/item_cap.jpg', price: 18, qty: 3, unit: 6 },
      { id: 'pack4', name: '4-Pack Caps', badge: 'Pack of 4', img: '/assets/sim/item_cap.jpg', price: 20, qty: 4, unit: 5 },
    ],
    correctItemId: 'pack4',
    saleQuestion: 'Step 2: You picked the 4-Pack for $20! How much does 1 cap cost?',
    saleOptions: ['$4 each', '$5 each', '$6 each', '$8 each'],
    correctSale: '$5 each',
    changeQuestion: 'Step 3: Theo pays with a $50 bill for the $20 pack. What is his change?',
    changeOptions: ['$20', '$25', '$30', '$35'],
    correctChange: '$30',
  },
  {
    id: 'coupon-checkout',
    badge: 'Round 3 of 3 · 20% Coupon + Extra Pin',
    prompt: 'Theo has a 20% OFF coupon for Wireless Headphones ($50). Tap the Headphones on the shelf:',
    hint: 'Tap Wireless Headphones ($50). 20% of $50 is $10 saved, so $50 − $10 = $40, plus $5 Pin = $45!',
    type: 'select_discount',
    items: [
      { id: 'sneakers3', name: 'High-Top Sneakers', img: '/assets/sim/item_sneakers.jpg', price: 40, pct: 20, save: 8, sale: 32 },
      { id: 'headphones', name: 'Wireless Headphones', img: '/assets/sim/item_headphones.jpg', price: 50, pct: 20, save: 10, sale: 40 },
      { id: 'backpack3', name: 'Adventure Backpack', img: '/assets/sim/item_backpack.jpg', price: 60, pct: 20, save: 12, sale: 48 },
    ],
    correctItemId: 'headphones',
    extraLabel: 'Fair Pin (+$5)',
    saleQuestion: 'Step 2: 20% off $50 leaves $40, plus a $5 Fair Pin. What is his total?',
    saleOptions: ['$35', '$45', '$50', '$55'],
    correctSale: '$45',
    changeQuestion: 'Step 3: Theo pays with a $100 bill for the $45 total. What is his change?',
    changeOptions: ['$45', '$50', '$55', '$65'],
    correctChange: '$55',
  },
];

export default function ShoppingMission({ onComplete, isAlreadyDone = false, audioEnabled = true }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [wrongMsg, setWrongMsg] = useState('');
  const [saleAnswer, setSaleAnswer] = useState(null);
  const [changeAnswer, setChangeAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const round = SHOP_ROUNDS[roundIdx];
  const chosenItem = round.items.find((it) => it.id === selectedId);
  const itemPickedCorrectly = selectedId === round.correctItemId;
  const saleSolved = saleAnswer === round.correctSale;
  const changeSolved = changeAnswer === round.correctChange;
  const roundDone = itemPickedCorrectly && saleSolved && changeSolved;

  const handlePickItem = (item) => {
    playClickSound();
    if (item.id === round.correctItemId) {
      setSelectedId(item.id);
      setWrongMsg('');
      playCorrectChime();
      if (audioEnabled) narrate(simFeedbackNarration('shop_item_right'), true);
    } else {
      sounds.wrong();
      if (round.type === 'better_buy') {
        setWrongMsg(`${item.name} is $${item.price} ÷ ${item.qty} = $${item.unit} per cap. Pick the cheaper unit price!`);
      } else if (round.id === 'coupon-checkout') {
        setWrongMsg(`Look for Wireless Headphones ($50) on the shelf — you tapped ${item.name}.`);
      } else {
        setWrongMsg(`${item.name} saves $${item.save} (${item.pct}% of $${item.price}). Find the one that saves $15!`);
      }
    }
  };

  const handleAnswerSale = (opt) => {
    playClickSound();
    setSaleAnswer(opt);
    if (opt === round.correctSale) {
      playCorrectChime();
    } else {
      sounds.wrong();
    }
  };

  const handleAnswerChange = (opt) => {
    playClickSound();
    setChangeAnswer(opt);
    if (opt === round.correctChange) {
      playCorrectChime();
      if (audioEnabled) narrate(simFeedbackNarration('shop_round_done'), true);
    } else {
      sounds.wrong();
    }
  };

  const handleNext = () => {
    playClickSound();
    if (roundIdx < SHOP_ROUNDS.length - 1) {
      setRoundIdx((r) => r + 1);
      setSelectedId(null);
      setWrongMsg('');
      setSaleAnswer(null);
      setChangeAnswer(null);
      setShowHint(false);
    } else {
      if (audioEnabled) narrate(simFeedbackNarration('station_complete'), true);
      onComplete?.();
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden relative">
      {/* Floating Hint Overlay (Zero layout shift) */}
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

      {/* 1. Round Telemetry Strip */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2 shrink-0">
        <span className="font-display font-black text-sm sm:text-base text-amber-300">
          {round.badge}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClickSound();
              setShowHint((h) => !h);
            }}
            className="text-xs sm:text-sm font-extrabold px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 hover:bg-amber-400/25 cursor-pointer transition"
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

      {/* 2. Prompt Card */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3.5 py-2 shrink-0">
        <p className="text-sm sm:text-base font-extrabold text-slate-100 leading-snug">
          {round.prompt}
        </p>
      </div>

      {/* 3. Illustrated Interactive Shop Shelf */}
      <div className={`grid gap-2.5 shrink-0 ${round.items.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {round.items.map((item) => {
          const isPicked = selectedId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => !itemPickedCorrectly && handlePickItem(item)}
              className={`rounded-2xl border-2 p-2 sm:p-2.5 flex flex-col items-center text-center transition-all cursor-pointer relative overflow-hidden ${
                isPicked
                  ? 'border-emerald-400 bg-emerald-950/50 shadow-[0_0_18px_rgba(52,211,153,0.4)]'
                  : itemPickedCorrectly
                  ? 'border-white/10 bg-[#120728]/50 opacity-55 cursor-default'
                  : 'border-purple-400/35 bg-[#190d3a]/90 hover:border-cyan-400 hover:scale-[1.02]'
              }`}
            >
              <span className="absolute top-2 right-2 bg-rose-500 text-white text-xs font-black px-2 py-0.5 rounded-full shadow z-10">
                {round.type === 'better_buy' ? item.badge : `${item.pct}% OFF`}
              </span>

              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-white/15 bg-[#160b36] mb-1 shrink-0">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              </div>

              <span className="font-display font-black text-sm sm:text-base text-white leading-tight truncate w-full">
                {item.name}
              </span>

              <span className="font-mono font-black text-sm sm:text-base text-amber-300 mt-0.5">
                {round.type === 'better_buy' ? `$${item.price} total` : `Tag: $${item.price}`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Wrong Item Feedback (before checkout opens) */}
      {!itemPickedCorrectly && (
        <div className="bg-[#0e0624]/80 border border-white/15 rounded-2xl px-4 py-3 flex items-center justify-center text-center flex-1 min-h-0">
          <p className={`text-sm sm:text-base font-bold ${wrongMsg ? 'text-rose-300' : 'text-slate-300'}`}>
            {wrongMsg ? `⚠️ ${wrongMsg}` : '👆 Tap an illustrated item card above to scan it at the register!'}
          </p>
        </div>
      )}

      {/* 4. Checkout Register (Progressive Step 2 -> Step 3 so it fits with ZERO scrolling) */}
      {itemPickedCorrectly && chosenItem && (
        <div className="bg-[#0e0624] border-2 border-cyan-400/40 rounded-2xl p-3 flex flex-col justify-between gap-2 flex-1 min-h-0 fade-in-up">
          {/* Visual Split Bar */}
          {round.type !== 'better_buy' ? (
            <div className="flex flex-col gap-1 shrink-0">
              <div className="flex justify-between text-xs sm:text-sm font-bold text-slate-300">
                <span>Price Split ({chosenItem.name})</span>
                <span className="text-amber-300">Original: ${chosenItem.price}</span>
              </div>
              <div className="w-full h-7 bg-white/10 rounded-xl overflow-hidden flex text-xs sm:text-sm font-black">
                <div
                  style={{ width: `${100 - chosenItem.pct}%` }}
                  className="bg-emerald-500 text-slate-950 flex items-center justify-center"
                >
                  Pay {100 - chosenItem.pct}% {saleSolved ? `($${chosenItem.sale})` : '(?)'}
                </div>
                <div
                  style={{ width: `${chosenItem.pct}%` }}
                  className="bg-rose-500 text-white flex items-center justify-center"
                >
                  Save {chosenItem.pct}% (${chosenItem.save})
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 text-sm font-bold shrink-0">
              <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 flex justify-between">
                <span className="text-slate-300">3-Pack ($18 ÷ 3):</span>
                <span className="text-rose-300 font-mono font-black">$6 / cap</span>
              </div>
              <div className="bg-emerald-950/60 border border-emerald-400/50 rounded-xl px-3 py-1.5 flex justify-between">
                <span className="text-emerald-200">4-Pack ($20 ÷ 4):</span>
                <span className="text-emerald-300 font-mono font-black">{saleSolved ? '$5 / cap ✓' : '? / cap'}</span>
              </div>
            </div>
          )}

          {/* Step 2 (shown until solved), then Step 3 (Change) */}
          {!saleSolved ? (
            <div className="my-auto">
              <p className="text-sm sm:text-base font-extrabold text-amber-300 mb-2">
                {round.saleQuestion}
              </p>
              <div className="grid grid-cols-4 gap-2">
                {round.saleOptions.map((opt) => {
                  const picked = saleAnswer === opt;
                  const isRight = opt === round.correctSale;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswerSale(opt)}
                      className={`py-2 rounded-xl border-2 text-sm sm:text-base font-black transition cursor-pointer ${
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
          ) : !changeSolved ? (
            <div className="my-auto fade-in-up">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-300 mb-1.5">
                <span>✓ Step 2 Solved: {round.correctSale}</span>
                {round.extraLabel && <span className="text-amber-300">{round.extraLabel}</span>}
              </div>
              <p className="text-sm sm:text-base font-extrabold text-cyan-300 mb-2">
                {round.changeQuestion}
              </p>
              <div className="grid grid-cols-4 gap-2">
                {round.changeOptions.map((opt) => {
                  const picked = changeAnswer === opt;
                  const isRight = opt === round.correctChange;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswerChange(opt)}
                      className={`py-2 rounded-xl border-2 text-sm sm:text-base font-black transition cursor-pointer ${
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
            <div className="flex items-center justify-between bg-emerald-950/90 border-2 border-emerald-400/60 rounded-xl px-4 py-2.5 my-auto fade-in-up">
              <span className="text-sm sm:text-base font-black text-emerald-300">
                ✓ Receipt Verified! Total {round.correctSale} · Change {round.correctChange}
              </span>
              <button
                onClick={handleNext}
                className="btn-gold font-display font-black text-sm sm:text-base py-2 px-5 rounded-full cursor-pointer shrink-0"
              >
                {roundIdx < SHOP_ROUNDS.length - 1 ? 'Next Task →' : 'Complete Station A ✓'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
