// src/components/BetterBuyDiagram.jsx
export default function BetterBuyDiagram({
  labelA, qtyA, priceA, unitPriceA,
  labelB, qtyB, priceB, unitPriceB,
  missing = 'none',
  previewValue = null,
}) {
  const aHidden = missing === 'a' || missing === 'both';
  const bHidden = missing === 'b' || missing === 'both';
  const showA = aHidden ? (previewValue ?? '?') : unitPriceA;
  const showB = bHidden ? (previewValue ?? '?') : unitPriceB;

  const pill = (cx, y, text, fill, stroke, dashed) => (
    <g>
      <rect
        x={cx - 46} y={y} width="92" height="28" rx="14"
        fill={fill} stroke={stroke} strokeWidth="2.5"
        strokeDasharray={dashed ? '5 4' : 'none'}
      />
      <text x={cx} y={y + 19} textAnchor="middle" className="diagram-num-sm">{text}</text>
    </g>
  );

  const card = (x, label, qty, price, unitDisplay, isMissing) => {
    const cx = x + 60;
    return (
      <g>
        <rect
          x={x} y="10" width="120" height="214" rx="16"
          fill="rgba(124,92,191,0.16)" stroke="#7C5CBF" strokeWidth="3"
        />
        <text x={cx} y="32" textAnchor="middle" className="diagram-label">{label}</text>

        {pill(cx, 42, qty, '#4A90D9', '#2E5C8A', false)}
        <text x={cx} y="86" textAnchor="middle" className="diagram-label">quantity</text>

        {pill(cx, 96, price, '#FF8A50', '#E65C00', false)}
        <text x={cx} y="140" textAnchor="middle" className="diagram-label">total price</text>

        {pill(
          cx, 150, String(unitDisplay),
          isMissing ? '#FFF9C4' : '#FFD54F',
          isMissing ? '#FFB300' : '#FF8F00',
          isMissing
        )}
        <text x={cx} y="196" textAnchor="middle" className="diagram-label">price each</text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 280 232"
      className="shape-dims-diagram"
      role="img"
      aria-label={`Compare ${labelA} versus ${labelB}`}
    >
      {card(6, labelA, qtyA, priceA, showA, missing === 'a' || missing === 'both')}
      {card(154, labelB, qtyB, priceB, showB, missing === 'b' || missing === 'both')}
    </svg>
  );
}
