// src/features/simulate/simulations/ShoppingMission.jsx
// 🛒 Shopping Mission — Interactive Mall Store Checkout & Discount Calculator.
// Students select discount percentage tags, explore how the price splits into
// Discount Savings vs Final Sale Price on a live visual bar, and process the sale.
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS_DATA = [
  {
    item: 'Skateboard',
    emoji: '🛹',
    originalPrice: 100,
    percentOff: 20,
    discountOptions: [10, 20, 25, 50],
    discountAmount: 20,
    salePrice: 80,
  },
  {
    item: 'Sneakers',
    emoji: '👟',
    originalPrice: 80,
    percentOff: 25,
    discountOptions: [15, 20, 25, 30],
    discountAmount: 20,
    salePrice: 60,
  },
  {
    item: 'Headphones',
    emoji: '🎧',
    originalPrice: 60,
    percentOff: 50,
    discountOptions: [20, 25, 40, 50],
    discountAmount: 30,
    salePrice: 30,
  },
];

export default function ShoppingMission({ onComplete }) {
  const [round, setRound] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [step, setStep] = useState('select_coupon'); // 'select_coupon' | 'feedback' | 'receipt'
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentData = ROUNDS_DATA[round];

  const handleCouponSelect = (pct) => {
    sounds.click();
    setAppliedCoupon(pct);
    const correct = pct === currentData.percentOff;
    setIsCorrect(correct);
    if (correct) {
      sounds.correct();
      setStep('receipt');
    } else {
      sounds.wrong();
      setStep('feedback');
    }
  };

  const handleRetry = () => {
    setAppliedCoupon(null);
    setIsCorrect(false);
    setStep('select_coupon');
  };

  const handleNextRound = () => {
    if (round + 1 < ROUNDS_DATA.length) {
      setRound(prev => prev + 1);
      setAppliedCoupon(null);
      setStep('select_coupon');
      setShowHint(false);
      setIsCorrect(false);
    } else {
      onComplete?.(ROUNDS_DATA.length);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 12, padding: '4px 0' }}>
      {/* Header telemetry bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.04)', padding: '8px 14px', borderRadius: 'var(--radius-md)' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--gold)' }}>
          Sale {round + 1} / {ROUNDS_DATA.length}
        </span>
        <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
          🛍️ Mall Store Checkout
        </span>
      </div>

      {/* Main product display card */}
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 'var(--radius-lg)', padding: '16px 18px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <div style={{ fontSize: '3rem', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}>
          {currentData.emoji}
        </div>
        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, textAlign: 'center', margin: '0 0 2px 0' }}>
            {currentData.item}
          </h4>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', alignItems: 'center' }}>
            <span style={{ fontSize: '0.95rem', textDecoration: appliedCoupon ? 'line-through' : 'none', color: appliedCoupon ? 'var(--color-text-muted)' : 'var(--gold)', fontWeight: 700 }}>
              Original Price: ${currentData.originalPrice}
            </span>
            <span style={{ background: 'rgba(239, 83, 80, 0.2)', color: '#ef5350', padding: '2px 8px', borderRadius: 12, fontSize: '0.8rem', fontWeight: 800, border: '1px solid rgba(239, 83, 80, 0.4)' }}>
              {currentData.percentOff}% OFF SALE
            </span>
          </div>
        </div>

        {/* Step 1: Tap to apply coupon */}
        {step === 'select_coupon' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', marginTop: 8 }}>
            <p style={{ fontSize: '0.92rem', textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: 6 }}>
              Tap the correct <strong>{currentData.percentOff}% Discount Coupon</strong> to scan it at the register:
            </p>

            {/* Hint toggle */}
            <div style={{ textAlign: 'center', marginBottom: 10 }}>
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
                    💡 Look at the sale tag! The item says "{currentData.percentOff}% OFF" — find the coupon that matches!
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {currentData.discountOptions.map((pct) => (
                <motion.button
                  key={pct}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCouponSelect(pct)}
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: 'var(--radius-md)',
                    padding: '10px 4px',
                    color: '#fff',
                    fontWeight: 800,
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <span>🏷️</span>
                  <span>{pct}%</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 1b: Wrong answer feedback */}
        {step === 'feedback' && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ width: '100%', marginTop: 8, textAlign: 'center' }}>
            <div style={{ background: 'rgba(239, 83, 80, 0.15)', border: '1px solid rgba(239, 83, 80, 0.4)', borderRadius: 'var(--radius-md)', padding: '14px 16px', marginBottom: 12 }}>
              <div style={{ fontSize: '1.4rem', marginBottom: 4 }}>🤔</div>
              <p style={{ color: '#ef5350', fontWeight: 700, fontSize: '1rem', margin: '0 0 6px 0' }}>
                Not quite! You picked {appliedCoupon}%
              </p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem', margin: 0 }}>
                💡 Hint: The sale tag says <strong style={{ color: '#ffd54f' }}>{currentData.percentOff}% OFF</strong> — look for a coupon that matches the exact discount percentage!
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={handleRetry}>Try Again 🔄</Button>
          </motion.div>
        )}

        {/* Step 2: Interactive visual price bar & receipt calculation */}
        {step === 'receipt' && (
          <AnimatePresence>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
              {/* Visual Percentage Breakdown Bar */}
              <div style={{ width: '100%', background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 4, border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ display: 'flex', height: 26, borderRadius: 8, overflow: 'hidden', fontWeight: 800, fontSize: '0.78rem' }}>
                  <div style={{ width: `${100 - currentData.percentOff}%`, background: 'linear-gradient(90deg, #4caf50, #66bb6a)', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'width 0.6s ease' }}>
                    Sale Price: ${currentData.salePrice} ({100 - currentData.percentOff}%)
                  </div>
                  <div style={{ width: `${currentData.percentOff}%`, background: 'linear-gradient(90deg, #ef5350, #e57373)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'width 0.6s ease' }}>
                    Save: ${currentData.discountAmount} ({currentData.percentOff}%)
                  </div>
                </div>
              </div>

              {/* Digital Register Receipt */}
              <div style={{ background: 'rgba(0, 0, 0, 0.4)', border: '1px dashed rgba(255,255,255,0.25)', borderRadius: 'var(--radius-md)', padding: '12px 16px', fontFamily: 'monospace', fontSize: '0.9rem', color: '#e0e0e0', display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Original Price:</span>
                  <span>${currentData.originalPrice}.00</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ef5350' }}>
                  <span>Discount ({currentData.percentOff}%):</span>
                  <span>-${currentData.discountAmount}.00</span>
                </div>
                <div style={{ height: 1, background: 'rgba(255,255,255,0.2)', margin: '4px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#81c784', fontWeight: 'bold', fontSize: '1rem' }}>
                  <span>YOU PAY (SALE PRICE):</span>
                  <span>${currentData.salePrice}.00</span>
                </div>
              </div>

              <div style={{ textAlign: 'center', marginTop: 4 }}>
                <Button variant="primary" size="md" onClick={handleNextRound}>
                  {round + 1 < ROUNDS_DATA.length ? 'Next Sale 🛍️' : 'Complete Shopping Mission! 🏆'}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
