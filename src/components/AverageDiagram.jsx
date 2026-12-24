// src/components/AverageDiagram.jsx
const CHIP_COLOURS = [
  { fill: '#4A90D9', stroke: '#2E5C8A' },
  { fill: '#9C7FD8', stroke: '#6A4C93' },
  { fill: '#FF8A50', stroke: '#E65C00' },
];

export default function AverageDiagram({
  values = [],
  meanLabel = 'Mean',
  meanValue,
  missing = 'none',
  previewValue = null,
  unit = '',
}) {
  const n = values.length || 1;
  const spacing = 88;
  const startX = 140 - ((n - 1) * spacing) / 2;

  const displayFor = (slot, real) => {
    if (missing !== slot) return `${real}${unit ? ' ' + unit : ''}`;
    return previewValue != null ? `${previewValue}${unit ? ' ' + unit : ''}` : '?';
  };

  return (
    <svg
      viewBox="0 0 280 236"
      className="shape-dims-diagram"
      role="img"
      aria-label={`Data values with ${meanLabel} bond diagram`}
    >
      {values.map((v, i) => {
        const colour = CHIP_COLOURS[i % CHIP_COLOURS.length];
        const cx = startX + i * spacing;
        const isMissing = missing === v.slot;
        const text = displayFor(v.slot, v.value);
        return (
          <g key={v.slot}>
            <rect
              x={cx - 40} y="16" width="80" height="34" rx="17"
              fill={isMissing ? '#FFF9C4' : colour.fill}
              stroke={isMissing ? '#FFB300' : colour.stroke}
              strokeWidth="3"
              strokeDasharray={isMissing ? '5 4' : 'none'}
            />
            <text x={cx} y="38" textAnchor="middle" className="diagram-num-sm">{text}</text>
            <text x={cx} y="68" textAnchor="middle" className="diagram-label">{v.label}</text>
          </g>
        );
      })}

      {values.map((v, i) => (
        <line key={`ln-${v.slot}`} x1={startX + i * spacing} y1="76" x2="140" y2="132" stroke="#9B8AC4" strokeWidth="2.5" />
      ))}

      <circle
        cx="140" cy="168" r="34"
        fill={missing === 'mean' ? '#FFF9C4' : '#FFD54F'}
        stroke={missing === 'mean' ? '#FFB300' : '#FF8F00'}
        strokeWidth="3"
        strokeDasharray={missing === 'mean' ? '6 4' : 'none'}
      />
      <text x="140" y="175" textAnchor="middle" className="diagram-num">
        {missing === 'mean' ? (previewValue ?? '?') : meanValue}{unit ? ` ${unit}` : ''}
      </text>
      {/* Placed cleanly below circle bottom (168 + 34 = 202) */}
      <text x="140" y="222" textAnchor="middle" className="diagram-label">{meanLabel}</text>
    </svg>
  );
}
