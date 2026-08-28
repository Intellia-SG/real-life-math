// src/components/BetterBuyDiagram.jsx
// Two "price tag" cards side by side, each showing a quantity and a total
// price — used for unit-rate / "better buy" comparison questions. Every
// number sits inside its own light-coloured pill (matching the numeric
// styling used everywhere else in the module) so it stays readable
// against the dark card background. The unit price for one/both cards
// can be hidden behind a dashed "?" pill.

export default function BetterBuyDiagram({
  labelA, qtyA, priceA, unitPriceA,
  labelB, qtyB, priceB, unitPriceB,
  missing = 'none', // 'a' | 'b' | 'both' | 'none'
  previewValue = null,
  unit = '',
}) {
  const aHidden = missing === 'a' || missing === 'both';
  const bHidden = missing === 'b' || missing === 'both';
  const showA = aHidden ? (previewValue ?? '?') : unitPriceA;
  const showB = bHidden ? (previewValue ?? '?') : unitPriceB;

  const pill = (cx, y, text, fill, stroke, dashed) => (
    <g>
      <rect x={cx - 44} y={y} width="88" height="28" rx="14"
        fill={fill} stroke={stroke} strokeWidth="2.5"
        strokeDasharray={dashed ? '5 4' : 'none'} />
      <text x={cx} y={y + 20} textAnchor="middle" className="diagram-num-sm">{text}</text>
    </g>
  );

  const card = (x, label, qty, price, unitDisplay, isMissing) => {
    const cx = x + 59;
    return (
      <g>
        <rect x={x} y="14" width="118" height="200" rx="16"
          fill="rgba(124,92,191,0.16)" stroke="#7C5CBF" strokeWidth="3" />
        <text x={cx} y="38" textAnchor="middle" className="diagram-label">{label}</text>

        {pill(cx, 48, qty, '#4A90D9', '#2E5C8A', false)}
        <text x={cx} y="94" textAnchor="middle" className="diagram-label">quantity</text>

        {pill(cx, 104, price, '#FF8A50', '#E65C00', false)}
        <text x={cx} y="150" textAnchor="middle" className="diagram-label">total price</text>

        {pill(cx, 160, `${unitDisplay}${unit ? ' ' + unit : ''}`,
          isMissing ? '#FFF9C4' : '#FFD54F',
          isMissing ? '#FFB300' : '#FF8F00',
          isMissing)}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 280 228"
      className="shape-dims-diagram"
      role="img"
      aria-label={`Compare ${labelA} at ${showA} per unit versus ${labelB} at ${showB} per unit`}
    >
      {card(6, labelA, qtyA, priceA, showA, missing === 'a' || missing === 'both')}
      {card(156, labelB, qtyB, priceB, showB, missing === 'b' || missing === 'both')}
    </svg>
  );
}
