// src/components/RatioScaleDiagram.jsx
// Shows an original ratio (e.g. a recipe's flour : sugar) scaled up or
// down to a new batch size — two label chips per row, connected by a
// "scaled ↓" arrow, matching the dashed-highlight visual language used
// across every diagram in the module. Row headers ("Original" / "New
// Batch") sit at the left margin so each chip's own label can stay a
// single short word and never collide with its neighbour.

export default function RatioScaleDiagram({
  partALabel = 'Part A',
  partBLabel = 'Part B',
  origA, origB,
  scaledA, scaledB,
  missing = 'none', // 'scaledA' | 'scaledB' | 'none'
  previewValue = null,
  unit = '',
}) {
  const showScaledA = missing === 'scaledA' ? (previewValue ?? '?') : scaledA;
  const showScaledB = missing === 'scaledB' ? (previewValue ?? '?') : scaledB;

  const chip = (x, y, value, label, isMissing, colour) => (
    <g>
      <rect x={x} y={y} width="92" height="30" rx="15"
        fill={isMissing ? '#FFF9C4' : colour.fill}
        stroke={isMissing ? '#FFB300' : colour.stroke}
        strokeWidth="3" strokeDasharray={isMissing ? '5 4' : 'none'} />
      <text x={x + 46} y={y + 21} textAnchor="middle" className="diagram-num-sm">
        {value}{unit ? ` ${unit}` : ''}
      </text>
      <text x={x + 46} y={y - 8} textAnchor="middle" className="diagram-label">{label}</text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 280 200"
      className="shape-dims-diagram"
      role="img"
      aria-label={`Original ratio ${origA} to ${origB}, scaled to ${showScaledA} to ${showScaledB}`}
    >
      {/* Row headers, kept far left so chip labels stay short & centred */}
      <text x="4" y="52" textAnchor="start" className="diagram-label" style={{ opacity: 0.75 }}>Original</text>
      <text x="4" y="158" textAnchor="start" className="diagram-label" style={{ opacity: 0.75 }}>New batch</text>

      {/* Original row */}
      {chip(78, 38, origA, partALabel, false, { fill: '#4A90D9', stroke: '#2E5C8A' })}
      {chip(182, 38, origB, partBLabel, false, { fill: '#FF8A50', stroke: '#E65C00' })}
      <text x="176" y="57" textAnchor="middle" className="diagram-label" style={{ fontSize: '1.1em' }}>:</text>

      {/* Scale arrow */}
      <line x1="140" y1="84" x2="140" y2="120" stroke="#9B8AC4" strokeWidth="3" markerEnd="url(#arrowHead)" />
      <defs>
        <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#9B8AC4" />
        </marker>
      </defs>

      {/* Scaled row */}
      {chip(78, 144, showScaledA, partALabel, missing === 'scaledA', { fill: '#4A90D9', stroke: '#2E5C8A' })}
      {chip(182, 144, showScaledB, partBLabel, missing === 'scaledB', { fill: '#FF8A50', stroke: '#E65C00' })}
      <text x="176" y="163" textAnchor="middle" className="diagram-label" style={{ fontSize: '1.1em' }}>:</text>
    </svg>
  );
}
