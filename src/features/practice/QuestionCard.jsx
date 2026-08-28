// src/features/practice/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import ValueBondDiagram from '../../components/ValueBondDiagram.jsx';
import BetterBuyDiagram from '../../components/BetterBuyDiagram.jsx';
import RatioScaleDiagram from '../../components/RatioScaleDiagram.jsx';
import AverageDiagram from '../../components/AverageDiagram.jsx';

/**
 * Renders a single question card with topic badge, visual aid,
 * question text, option grid, optional hint, and mascot row.
 *
 * Every generator in questionBank.js attaches its own fully-formed
 * diagram-props object (bond / betterBuy / ratioScale / average) — this
 * component just hands those straight to the matching SVG diagram. Plain
 * text question types (true/false, word problems, "identify the
 * operation") use visual: 'sentence' and render no diagram at all.
 */
const TYPE_LABELS = {
  percentage_discount: 'Percentage Discount',
  percentage_tax_tip: 'Tax & Tip',
  unit_rate_better_buy: 'Better Buy',
  rate_distance_time: 'Speed, Distance & Time',
  ratio_scale: 'Ratio Scaling',
  profit_loss: 'Profit & Loss',
  true_false_reallife: 'True or False',
  word_problem_reallife: 'Word Problem',
  identify_operation: 'Identify the Operation',
  average_reallife: 'Data & Statistics',
};

export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
}) {
  const { type, questionText, visual, options, correctAnswer, explanation } = question;

  const topicLabel = TYPE_LABELS[type] || type.replace(/_/g, ' ');

  return (
    <div className="question-card glass-card">
      {/* Topic badge */}
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      {/* Question text */}
      <p className="question-text">{questionText}</p>

      {/* Visual aid */}
      {visual === 'value_bond' && (
        <div className="question-visual">
          <ValueBondDiagram {...question.bond} animated />
        </div>
      )}
      {visual === 'better_buy' && (
        <div className="question-visual">
          <BetterBuyDiagram {...question.betterBuy} />
        </div>
      )}
      {visual === 'ratio_scale' && (
        <div className="question-visual">
          <RatioScaleDiagram {...question.ratioScale} />
        </div>
      )}
      {visual === 'average' && (
        <div className="question-visual">
          <AverageDiagram {...question.average} />
        </div>
      )}

      {/* Hint */}
      {showHint && !confirmed && (
        <HintBubble>{question.hint1}</HintBubble>
      )}

      {/* Options */}
      <div className="options-grid">
        {options.map((opt) => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correctAnswer) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) {
            cls += ' selected';
          }
          return (
            <button key={opt} className={cls} onClick={() => onSelect(opt)} disabled={confirmed}>
              {opt}
            </button>
          );
        })}
      </div>

      {/* Explanation shown after confirmation */}
      {confirmed && explanation && (
        <div style={{
          marginTop: 14,
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--radius-md)',
          fontSize: '1rem',
          color: 'rgba(255,255,255,0.8)',
        }}>
          💡 {explanation}
        </div>
      )}

      {/* Mascot */}
      <div className="mascot-container" style={{ marginTop: 16 }}>
        <span className="mascot" aria-hidden="true">🦉</span>
        <div className="speech-bubble">
          {confirmed
            ? selected === correctAnswer
              ? "Brilliant! You got it! 🎉"
              : "Keep trying! You'll get it! 💪"
            : "Turn the story into a math sentence…"}
        </div>
      </div>
    </div>
  );
}
