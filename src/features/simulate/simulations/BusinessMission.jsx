// src/features/simulate/simulations/BusinessMission.jsx
// 💰 Business Mission — Market Stall & Profit/Loss Gauge.
// Students serve customers at their market stall, ring up sales into the cash register,
// and observe the live balance meter comparing Revenue vs Operating Expenses to calculate Profit or Loss!
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const STALLS_DATA = [
  {
    name: 'Lemonade Stand',
    emoji: '🍋',
    pricePerUnit: 3,
    totalCustomers: 5,
    operatingCost: 10,
  },
  {
    name: 'Cupcake Cart',
    emoji: '🧁',
    pricePerUnit: 4,
    totalCustomers: 4,
    operatingCost: 18,
  },
  {
    name: 'Sticker Stall',
    emoji: '⭐',
    pricePerUnit: 2,
    totalCustomers: 8,
    operatingCost: 10,
  },
];

export default function BusinessMission({ onComplete }) {
  const [round, setRound] = useState(0);
  const [servedCount, setServedCount] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const stall = STALLS_DATA[round];
  const revenue = servedCount * stall.pricePerUnit;
  const profitLoss = revenue - stall.operatingCost;
  const isFinished = servedCount >= stall.totalCustomers;

  const handleServe = () => {
    if (servedCount < stall.totalCustomers) {
      sounds.click();
      setServedCount(prev => prev + 1);
    }
  };

  const handleNextRound = () => {
    if (round + 1 < STALLS_DATA.length) {
      setRound(prev => prev + 1);
      setServedCount(0);
      setShowHint(false);
    } else {
      onComplete?.(STALLS_DATA.length);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 12, padding: '4px 0' }}>
      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.04)', padding: '8px 14px', borderRadius: 'var(--radius-md)' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--gold)' }}>
          {stall.emoji} {stall.name} (Round {round + 1} / {STALLS_DATA.length})
        </span>
        <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
          💰 Market Stall Manager
        </span>
      </div>

      {/* Market Stall Interactive Workspace */}
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 'var(--radius-lg)', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        
        {/* Stall Info & Cost Banner */}
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', background: 'rgba(0,0,0,0.25)', padding: '10px 14px', borderRadius: 'var(--radius-md)' }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Unit Selling Price</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--gold)' }}>${stall.pricePerUnit} / item</div>
          </div>
          <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.1)' }} />
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Daily Stall Expense</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ef5350' }}>${stall.operatingCost}</div>
          </div>
        </div>

        {/* Customer Line & Interactive Serve Action */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
            Tap <strong>"Serve Customer 🔔"</strong> to ring up sales in the register:
          </p>

          {/* Hint toggle */}
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { sounds.click(); setShowHint(!showHint); }}
              style={{
                background: showHint ? 'rgba(255, 193, 7, 0.2)' : 'rgba(255,255,255,0.06)',
                border: showHint ? '1px solid rgba(255, 193, 7, 0.5)' : '1px solid rgba(255,255,255,0.15)',
                borderRadius: 20,
                padding: '4px 14px',
                color: showHint ? '#ffd54f' : 'var(--color-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              💡 {showHint ? 'Hide Hint' : 'Show Hint'}
            </motion.button>
            <AnimatePresence>
              {showHint && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ fontSize: '0.85rem', color: '#ffd54f', marginTop: 6, fontStyle: 'italic' }}
                >
                  💡 Profit = Revenue − Expenses. Revenue = Price per item × Number of items sold. Serve all customers and see if you make a profit!
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
            {Array.from({ length: stall.totalCustomers }).map((_, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.9 }}
                onClick={handleServe}
                disabled={i < servedCount}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  border: i < servedCount ? '2px solid #81c784' : '2px solid rgba(255,255,255,0.2)',
                  background: i < servedCount ? 'rgba(76, 175, 80, 0.25)' : 'rgba(255,255,255,0.06)',
                  fontSize: '1.3rem',
                  cursor: i < servedCount ? 'default' : 'pointer',
                  opacity: i < servedCount ? 0.6 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {i < servedCount ? '✅' : '👤'}
              </motion.button>
            ))}
          </div>

          {!isFinished ? (
            <Button variant="primary" size="md" onClick={handleServe}>
              Serve Customer (${stall.pricePerUnit}) 🔔
            </Button>
          ) : (
            <div style={{ color: '#81c784', fontWeight: 800, fontSize: '0.95rem' }}>
              🎉 All customers served for today!
            </div>
          )}
        </div>

        {/* Real-time Profit / Loss Financial Gauge */}
        <div style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-md)', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700 }}>
            <span>Revenue ({servedCount} items sold): <strong style={{ color: '#81c784' }}>${revenue}</strong></span>
            <span>Expenses: <strong style={{ color: '#ef5350' }}>${stall.operatingCost}</strong></span>
          </div>

          {/* Visual Balance Bar */}
          <div style={{ width: '100%', height: 16, background: 'rgba(255,255,255,0.1)', borderRadius: 8, overflow: 'hidden', position: 'relative' }}>
            <motion.div
              animate={{ width: `${Math.min(100, (revenue / Math.max(stall.operatingCost * 1.5, 1)) * 100)}%` }}
              transition={{ duration: 0.4 }}
              style={{
                height: '100%',
                background: profitLoss >= 0 ? 'linear-gradient(90deg, #4caf50, #81c784)' : 'linear-gradient(90deg, #ef5350, #ff8a80)',
              }}
            />
          </div>

          {/* Profit / Loss Outcome Badge */}
          <div style={{ textAlign: 'center', marginTop: 4 }}>
            {profitLoss > 0 ? (
              <span style={{ background: 'rgba(76, 175, 80, 0.2)', color: '#81c784', border: '1px solid rgba(76, 175, 80, 0.4)', padding: '4px 12px', borderRadius: 16, fontWeight: 800, fontSize: '0.9rem' }}>
                📈 PROFIT: +${profitLoss} (Revenue &gt; Expenses)
              </span>
            ) : profitLoss < 0 ? (
              <span style={{ background: 'rgba(239, 83, 80, 0.2)', color: '#ef5350', border: '1px solid rgba(239, 83, 80, 0.4)', padding: '4px 12px', borderRadius: 16, fontWeight: 800, fontSize: '0.9rem' }}>
                📉 LOSS: -${Math.abs(profitLoss)} (Expenses &gt; Revenue)
              </span>
            ) : (
              <span style={{ background: 'rgba(255, 193, 7, 0.2)', color: '#ffd54f', border: '1px solid rgba(255, 193, 7, 0.4)', padding: '4px 12px', borderRadius: 16, fontWeight: 800, fontSize: '0.9rem' }}>
                ⚖️ BREAK EVEN: $0 (Revenue = Expenses)
              </span>
            )}
          </div>
        </div>

        {/* Round Completion Action */}
        {isFinished && (
          <div style={{ textAlign: 'center', marginTop: 4 }}>
            <Button variant="primary" size="md" onClick={handleNextRound}>
              {round + 1 < STALLS_DATA.length ? 'Next Business Day 💰' : 'Complete Business Mission! 🏆'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
