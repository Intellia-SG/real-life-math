// src/components/AverageDiagram.jsx
// A small row of data-value chips (e.g. points scored across 3 games) plus
// a highlighted "Mean" result node — used for real-life statistics
// questions (average speed, average price, average score). Missing value
// can be any one data chip, or the mean itself.

const CHIP_COLOURS = [
  { fill: '#4A90D9', stroke: '#2E5C8A' },
  { fill: '#9C7FD8', stroke: '#6A4C93' },
  { fill: '#FF8A50', stroke: '#E65C00' },
];

export default function AverageDiagram({
  values = [],       // [{ slot, label, value }]
  meanLabel = 'Mean',
  meanValue,
  missing = 'none',  // one of values[].slot, or 'mean'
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
      viewBox="0 0 280 220"
      className="shape-dims-diagram"
      role="img"
      aria-label={`Data values with ${meanLabel} bond diagram`}
    >
      {/* Data value chips */}
      {values.map((v, i) => {
        const colour = CHIP_COLOURS[i % CHIP_COLOURS.length];
        const cx = startX + i * spacing;
        const isMissing = missing === v.slot;
        const text = displayFor(v.slot, v.value);
        return (
          <g key={v.slot}>
            <rect x={cx - 40} y="24" width="80" height="34" rx="17"
              fill={isMissing ? '#FFF9C4' : colour.fill}
              stroke={isMissing ? '#FFB300' : colour.stroke}
              strokeWidth="3" strokeDasharray={isMissing ? '5 4' : 'none'} />
            <text x={cx} y="46" textAnchor="middle" className="diagram-num-sm">{text}</text>
            <text x={cx} y="76" textAnchor="middle" className="diagram-label">{v.label}</text>
          </g>
        );
      })}

      {/* Branch lines to Mean node */}
      {values.map((v, i) => (
        <line key={`ln-${v.slot}`} x1={startX + i * spacing} y1="58" x2="140" y2="150" stroke="#9B8AC4" strokeWidth="2.5" />
      ))}

      {/* Mean result node */}
      <circle cx="140" cy="178" r="38"
        fill={missing === 'mean' ? '#FFF9C4' : '#FFD54F'}
        stroke={missing === 'mean' ? '#FFB300' : '#FF8F00'}
        strokeWidth="3" strokeDasharray={missing === 'mean' ? '6 4' : 'none'} />
      <text x="140" y="185" textAnchor="middle" className="diagram-num">
        {missing === 'mean' ? (previewValue ?? '?') : meanValue}{unit ? ` ${unit}` : ''}
      </text>
      <text x="140" y="212" textAnchor="middle" className="diagram-label">{meanLabel}</text>
    </svg>
  );
}
