// src/features/simulate/simulations/SpaceMission.jsx
// 🚀 Space Mission — Rocket Flight Trajectory & Telemetry Launcher.
// Students adjust rocket thruster speed (km/h) and flight duration (hours),
// calculate total distance via Distance = Speed × Time, and launch the rocket!
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const MISSIONS_DATA = [
  {
    target: 'Space Station Orbit',
    emoji: '🛰️',
    speedOptions: [30, 40, 50, 60],
    timeOptions: [2, 3, 4],
    defaultSpeed: 50,
    defaultTime: 3,
  },
  {
    target: 'Lunar Base Alpha',
    emoji: '🌕',
    speedOptions: [40, 60, 80],
    timeOptions: [3, 4, 5],
    defaultSpeed: 60,
    defaultTime: 4,
  },
  {
    target: 'Mars Explorer Relay',
    emoji: '🔴',
    speedOptions: [50, 75, 100],
    timeOptions: [2, 4, 5],
    defaultSpeed: 75,
    defaultTime: 4,
  },
];

export default function SpaceMission({ onComplete }) {
  const [round, setRound] = useState(0);
  const currentData = MISSIONS_DATA[round];

  const [selectedSpeed, setSelectedSpeed] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isLaunched, setIsLaunched] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const distance = (selectedSpeed || 0) * (selectedTime || 0);
  const canLaunch = selectedSpeed !== null && selectedTime !== null;

  const handleSpeedSelect = (s) => {
    sounds.click();
    setSelectedSpeed(s);
  };

  const handleTimeSelect = (t) => {
    sounds.click();
    setSelectedTime(t);
  };

  const handleLaunch = () => {
    sounds.correct();
    setIsLaunched(true);
  };

  const handleNextRound = () => {
    if (round + 1 < MISSIONS_DATA.length) {
      const nextRound = round + 1;
      setRound(nextRound);
      setSelectedSpeed(null);
      setSelectedTime(null);
      setIsLaunched(false);
      setShowHint(false);
    } else {
      onComplete?.(MISSIONS_DATA.length);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 12, padding: '4px 0' }}>
      {/* Telemetry Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.04)', padding: '8px 14px', borderRadius: 'var(--radius-md)' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--gold)' }}>
          {currentData.emoji} {currentData.target} (Launch {round + 1} / {MISSIONS_DATA.length})
        </span>
        <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
          🚀 Mission Control Panel
        </span>
      </div>

      {/* Main Interactive Control Panel */}
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 'var(--radius-lg)', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        
        {/* Orbital Visual Trajectory Line */}
        <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: 'var(--radius-md)', padding: '16px 14px', position: 'relative', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: '1.4rem' }}>🌍 Earth</span>
            <span style={{ fontSize: '1.4rem' }}>{currentData.emoji} {currentData.target}</span>
          </div>

          {/* Dotted Flight Track */}
          <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.15)', borderRadius: 2, position: 'relative' }}>
            <motion.div
              animate={{ left: isLaunched ? '90%' : '5%' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: -16,
                fontSize: '1.8rem',
                transform: 'translateX(-50%)',
                filter: 'drop-shadow(0 0 8px #0ea5e9)',
              }}
            >
              🚀
            </motion.div>
          </div>
        </div>

        {/* Telemetry Selectors (Speed & Time) */}
        {!isLaunched ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Hint toggle */}
            <div style={{ textAlign: 'center' }}>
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
                    💡 Remember: Distance = Speed × Time. Pick any speed and time, then calculate the total distance!
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Speed Selector */}
            <div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: 6 }}>
                1. Select Rocket Speed (km/h):
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {currentData.speedOptions.map(s => (
                  <button
                    key={s}
                    onClick={() => handleSpeedSelect(s)}
                    style={{
                      flex: 1,
                      padding: '8px 0',
                      borderRadius: 'var(--radius-md)',
                      border: selectedSpeed === s ? '2px solid #0ea5e9' : '1px solid rgba(255,255,255,0.15)',
                      background: selectedSpeed === s ? 'rgba(14, 165, 233, 0.25)' : 'rgba(255,255,255,0.06)',
                      color: '#fff',
                      fontWeight: 800,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                    }}
                  >
                    ⚡ {s} km/h
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selector */}
            <div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: 6 }}>
                2. Select Flight Duration (Hours):
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {currentData.timeOptions.map(t => (
                  <button
                    key={t}
                    onClick={() => handleTimeSelect(t)}
                    style={{
                      flex: 1,
                      padding: '8px 0',
                      borderRadius: 'var(--radius-md)',
                      border: selectedTime === t ? '2px solid #ffd54f' : '1px solid rgba(255,255,255,0.15)',
                      background: selectedTime === t ? 'rgba(255, 213, 79, 0.25)' : 'rgba(255,255,255,0.06)',
                      color: '#fff',
                      fontWeight: 800,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                    }}
                  >
                    ⏱️ {t} Hours
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* Live Distance Equation Telemetry */}
        {canLaunch && (
          <div style={{ background: 'rgba(0, 0, 0, 0.4)', border: '1px solid rgba(14, 165, 233, 0.3)', borderRadius: 'var(--radius-md)', padding: '12px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Telemetry Tele-Equation (Distance = Speed × Time)
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', margin: '4px 0' }}>
              <span style={{ color: '#0ea5e9' }}>{selectedSpeed} km/h</span> × <span style={{ color: '#ffd54f' }}>{selectedTime} hours</span> = <span style={{ color: '#81c784' }}>{distance} km</span>
            </div>
          </div>
        )}
        {!canLaunch && !isLaunched && (
          <div style={{ background: 'rgba(0, 0, 0, 0.4)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-md)', padding: '12px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Telemetry Tele-Equation (Distance = Speed × Time)
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-muted)', margin: '4px 0', fontStyle: 'italic' }}>
              Select speed and time to calculate distance...
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div style={{ textAlign: 'center' }}>
          {!isLaunched ? (
            <Button variant="primary" size="md" onClick={handleLaunch} disabled={!canLaunch} style={{ opacity: canLaunch ? 1 : 0.5 }}>
              {canLaunch ? 'IGNITE ENGINES & LAUNCH 🚀' : 'Select Speed & Time First'}
            </Button>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <div style={{ color: '#81c784', fontWeight: 800, fontSize: '0.95rem' }}>
                🎉 Mission Target Reached! Total Flight Distance: {distance} km
              </div>
              <Button variant="primary" size="md" onClick={handleNextRound}>
                {round + 1 < MISSIONS_DATA.length ? 'Next Space Launch 🚀' : 'Complete Space Mission! 🏆'}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
