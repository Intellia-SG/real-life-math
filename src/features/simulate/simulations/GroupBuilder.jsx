// src/features/simulate/simulations/GroupBuilder.jsx
// 🧩 Shared "tap-to-build" engine for every Simulate mission.
//
// Grade-6 friendly, hands-on, and judgment-free: kids tap dashed circles
// to fill them up to a small target, watch the total count climb, and get
// a celebratory recap once every group is full. There is no "correct" or
// "wrong" tap — every tap moves the build forward, so kids are free to
// explore the numbers at their own pace ("Explore and discover — no wrong
// answers!"). Each mission (Shopping / Business / Space) just feeds this
// component a themed scenario + numbers; all the tap/fill/celebrate logic
// lives here once.
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

// Cheerful default palette for the recap circles (matches the app's
// existing "world accent" colors so it feels native to the rest of the app).
const DEFAULT_COLORS = ['#ff7043', '#ffd54f', '#4caf50', '#0ea5e9', '#ec4899', '#9c27b0', '#00bcd4', '#ff5722', '#3f51b5', '#e91e63'];

export default function GroupBuilder({
  scenarioText,
  topLeftLabel,
  unitEmoji,
  groups,
  perGroup,
  groupNoun = 'group',
  launchEmoji = '🎉',
  resultTitle,
  resultLines = [],
  groupColors,
  round,
  totalRounds,
  isLastRound,
  onNext,
}) {
  const [filled, setFilled] = useState(() => Array(groups).fill(0));
  const [showLaunch, setShowLaunch] = useState(false);

  const total = groups * perGroup;
  const placed = filled.reduce((a, b) => a + b, 0);
  const complete = placed >= total;
  const colors = groupColors || Array.from({ length: groups }, (_, i) => DEFAULT_COLORS[i % DEFAULT_COLORS.length]);

  useEffect(() => {
    if (complete) {
      sounds.correct();
      const t = setTimeout(() => setShowLaunch(true), 150);
      return () => clearTimeout(t);
    }
  }, [complete]);

  const tapGroup = (idx) => {
    if (complete || filled[idx] >= perGroup) return;
    sounds.click();
    setFilled((prev) => {
      const next = [...prev];
      next[idx] += 1;
      return next;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.95rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700,
      }}>
        <span>{topLeftLabel}</span>
        <span>✨ No wrong answers!</span>
      </div>

      <p className="sim-instruction">{scenarioText}</p>

      <div style={{ position: 'relative' }}>
        <AnimatePresence>
          {showLaunch && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.7 }}
              animate={{ opacity: [1, 1, 0], y: -60, scale: 1.3 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              style={{ position: 'absolute', top: 0, left: '45%', fontSize: '2.2rem', zIndex: 5, pointerEvents: 'none' }}
            >
              {launchEmoji}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="group-builder-grid">
          {Array.from({ length: groups }).map((_, i) => {
            const count = filled[i];
            const isFull = count >= perGroup;
            return (
              <button
                key={i}
                type="button"
                className={`group-circle ${isFull ? 'full' : ''}`}
                onClick={() => tapGroup(i)}
                disabled={complete || isFull}
                aria-label={`${groupNoun} ${i + 1}, ${count} of ${perGroup} filled`}
              >
                <span className="group-circle-items">
                  {Array.from({ length: count }).map((_, j) => <span key={j}>{unitEmoji}</span>)}
                </span>
                <span className="group-circle-badge">{count}/{perGroup}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="group-builder-total">Placed: {placed} / {total}</p>

      <AnimatePresence>
        {complete && (
          <motion.div
            className="group-result"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <div className="group-result-row">
              {filled.map((count, i) => (
                <div key={i} className="group-result-circle" style={{ background: colors[i] }}>
                  {count}
                </div>
              ))}
            </div>
            <div className="running-sentence">{resultTitle}</div>
            {resultLines.map((line, i) => (
              <p key={i} style={{ textAlign: 'center', fontSize: '0.95rem', color: 'var(--color-text-muted)', margin: '4px 0 0' }}>
                {line}
              </p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ marginTop: 'auto', paddingTop: 10, flexShrink: 0 }}>
        {complete && (
          <Button variant="primary" size="sm" onClick={onNext} style={{ width: '100%' }}>
            {isLastRound ? 'Finish Mission ⭐' : 'Try Another →'}
          </Button>
        )}
      </div>

      <div className="sim-round-dots">Round {round + 1} / {totalRounds}</div>
    </div>
  );
}
