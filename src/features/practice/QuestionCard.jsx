// src/features/practice/QuestionCard.jsx
import React from 'react';
import ValueBondDiagram from '../../components/ValueBondDiagram.jsx';
import BetterBuyDiagram from '../../components/BetterBuyDiagram.jsx';
import RatioScaleDiagram from '../../components/RatioScaleDiagram.jsx';
import AverageDiagram from '../../components/AverageDiagram.jsx';
import { playClickSound } from '../../utils/audio.js';

const TYPE_LABELS = {
  percentage_discount: 'Percentage Discount',
  percentage_tax_tip: 'Tip & Fair Fee',
  unit_rate_better_buy: 'Unit Price · Better Buy',
  rate_distance_time: 'Speed, Distance & Time',
  ratio_scale: 'Ratio Scaling',
  profit_loss: 'Profit & Loss',
  true_false_reallife: 'True or False',
  word_problem_reallife: 'Real-Life Word Problem',
  identify_operation: 'Pick the Math Tool',
  average_reallife: 'Average (Mean)',
};

export default function QuestionCard({
  question,
  selectedOption = null,
  onSelectOption,
  showHints = false,
  hintLevel = 0,
  onUseHint,
  disabled = false,
  worldAccent = '#facc15',
}) {
  if (!question) return null;

  const { type, questionText, visual, options } = question;
  const topicLabel = TYPE_LABELS[type] || type.replace(/_/g, ' ');
  const hasVisual = visual && visual !== 'sentence' && visual !== 'none';

  return (
    <div className="w-full flex flex-col items-center gap-2.5 sm:gap-3 max-w-3xl my-auto">
      {/* Topic Badge */}
      <div
        style={{ borderColor: `${worldAccent}66`, color: worldAccent }}
        className="inline-flex items-center gap-2 bg-[#2a1752] border px-3.5 py-1 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider shrink-0"
      >
        <span>🧮</span>
        <span>{topicLabel}</span>
      </div>

      {/* Main Question Text */}
      <h3 className="font-display font-black text-base sm:text-xl md:text-2xl text-white text-center leading-snug max-w-3xl shrink-0 px-2">
        {questionText}
      </h3>

      {/* Visual Diagram */}
      {hasVisual && (
        <div className="w-full max-w-sm sm:max-w-md bg-[#120726]/90 border-2 border-purple-400/35 rounded-2xl p-2 sm:p-2.5 flex items-center justify-center shadow-xl shrink-0">
          {visual === 'value_bond' && <ValueBondDiagram {...question.bond} animated />}
          {visual === 'better_buy' && <BetterBuyDiagram {...question.betterBuy} />}
          {visual === 'ratio_scale' && <RatioScaleDiagram {...question.ratioScale} />}
          {visual === 'average' && <AverageDiagram {...question.average} />}
        </div>
      )}

      {/* Hint Banner (Guided Practice) */}
      {hintLevel > 0 && (
        <div className="w-full max-w-2xl bg-amber-950/70 border border-amber-400/60 rounded-xl p-2.5 text-left fade-in-up shrink-0">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase mb-0.5">
            <span>💡</span>
            <span>Ollie&apos;s Clue #{hintLevel}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-100 font-extrabold leading-snug">
            {hintLevel === 1 ? question.hint1 : question.hint2}
          </p>
        </div>
      )}

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 w-full max-w-2xl shrink-0">
        {options.map((opt, idx) => {
          const isSelected = selectedOption === opt;
          return (
            <button
              key={opt}
              disabled={disabled}
              onClick={() => {
                playClickSound();
                onSelectOption(opt);
              }}
              className={`py-2.5 sm:py-3 px-4 rounded-2xl border-2 font-display font-black text-sm sm:text-base flex items-center justify-between text-left transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'border-amber-400 bg-[#351b68] text-white shadow-[0_0_18px_rgba(250,204,21,0.5)] scale-[1.01]'
                  : 'border-white/15 bg-[#170b33]/90 text-slate-100 hover:border-amber-400/50 hover:bg-[#201042]'
              } disabled:cursor-not-allowed`}
            >
              <span className="flex-1 font-bold">{opt}</span>
              <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs text-slate-200 ml-2 shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hint Button */}
      {showHints && hintLevel < 2 && (
        <button
          onClick={onUseHint}
          disabled={disabled}
          className="text-xs sm:text-sm text-amber-300 hover:text-amber-200 font-extrabold flex items-center gap-1.5 underline cursor-pointer mt-0.5 shrink-0"
        >
          <span>💡 Need a hint? ({2 - hintLevel} left)</span>
        </button>
      )}
    </div>
  );
}
