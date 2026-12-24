// src/components/ValueBondDiagram.jsx
const LEG_COLOURS = [
  { fill: '#4A90D9', stroke: '#2E5C8A' },
  { fill: '#9C7FD8', stroke: '#6A4C93' },
  { fill: '#FF8A50', stroke: '#E65C00' },
];

export default function ValueBondDiagram({
  topLabel = 'Total',
  topValue,
  topUnit = '',
  legs = [],
  missing = 'none',
  previewValue = null,
  animated = false,
}) {
  const n = legs.length || 1;
  const spacing = n === 1 ? 0 : n === 2 ? 112 : 80;
  const startX = 140 - ((n - 1) * spacing) / 2;

  const isMissing = (slot) => missing === slot;
  const display = (leg) => {
    if (!isMissing(leg.slot)) return `${leg.value}${leg.unit ? ' ' + leg.unit : ''}`;
    return previewValue != null ? `${previewValue}${leg.unit ? ' ' + leg.unit : ''}` : '?';
  };

  const fillFor = (slot) => (isMissing(slot) ? '#FFF9C4' : undefined);
  const strokeFor = (slot) => (isMissing(slot) ? '#FFB300' : undefined);
  const dashFor = (slot) => (isMissing(slot) ? '6 4' : 'none');

  const fontSizeFor = (text) => {
    const len = String(text).length;
    if (len <= 5) return undefined;
    if (len <= 7) return '0.84em';
    return '0.70em';
  };

  const topIsMissing = missing === 'top';
  const topText = topIsMissing
    ? (previewValue != null ? `${previewValue}${topUnit}` : '?')
    : `${topValue}${topUnit}`;

  return (
    <svg
      viewBox="0 0 280 264"
      className={`dimension-bond-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`${topLabel} bond diagram`}
    >
      {/* Top label placed cleanly ABOVE the top circle (circle top = 64 - 38 = 26) */}
      <text x="140" y="15" textAnchor="middle" className="diagram-label">{topLabel}</text>

      {legs.map((leg, i) => (
        <line
          key={`line-${leg.slot}`}
          x1="140" y1="102"
          x2={startX + i * spacing} y2="165"
          stroke="#9B8AC4" strokeWidth="3"
        />
      ))}

      <circle
        cx="140" cy="64" r="38"
        fill={topIsMissing ? '#FFF9C4' : '#FFD54F'}
        stroke={topIsMissing ? '#FFB300' : '#FF8F00'}
        strokeWidth="3"
        strokeDasharray={topIsMissing ? '6 4' : 'none'}
      />
      <text x="140" y="71" textAnchor="middle" className="diagram-num" style={{ fontSize: fontSizeFor(topText) }}>
        {topText}
      </text>

      {legs.map((leg, i) => {
        const colour = LEG_COLOURS[i % LEG_COLOURS.length];
        const cx = startX + i * spacing;
        const legText = display(leg);
        return (
          <g key={leg.slot}>
            <circle
              cx={cx} cy="199" r="34"
              fill={fillFor(leg.slot) || colour.fill}
              stroke={strokeFor(leg.slot) || colour.stroke}
              strokeWidth="3"
              strokeDasharray={dashFor(leg.slot)}
            />
            <text x={cx} y="206" textAnchor="middle" className="diagram-num" style={{ fontSize: fontSizeFor(legText) }}>
              {legText}
            </text>
            <text x={cx} y="252" textAnchor="middle" className="diagram-label">
              {leg.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
