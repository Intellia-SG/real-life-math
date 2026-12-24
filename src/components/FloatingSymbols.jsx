import React, { useMemo } from 'react';

export const FLOAT_ITEMS = [
  '%', '$', '=', '?', 'km/h', ':', '÷', '×',
  '🛒', '💰', '🚀', '🏷️', '📊', '🧮', '🦉',
];

export function FloatingSymbols({ count = 16 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const symbol = FLOAT_ITEMS[i % FLOAT_ITEMS.length];
        return {
          symbol,
          left: (i * 6.5 + (i % 3) * 2) % 96,
          top: (i * 11 + 5) % 90,
          delay: (i * 1.3) % 16,
          duration: 18 + (i % 6) * 2,
        };
      }),
    [count]
  );

  return (
    <div className="floating-bg-container" aria-hidden="true">
      {items.map((item, idx) => (
        <span
          key={idx}
          className="floating-bg-item text-3xl sm:text-4xl"
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}

export default FloatingSymbols;
