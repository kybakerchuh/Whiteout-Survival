import React, { useEffect, useState } from 'react';
import { Lightbulb, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { OstQuestion, OstTopic } from '../data/ostTopics';
import { RichMathText } from './MathExpr';
import { QuestionVisual } from './QuestionVisual';
import { sound } from '../utils/sound';

interface OstQuestionModalProps {
  topic: OstTopic;
  question: OstQuestion;
  headerTitle: string;
  rewardLabel: string;
  stepCurrent?: number;
  stepTotal?: number;
  onComplete: (correct: boolean) => void;
  onCancel?: () => void;
}

const CHOICE_KEYS = ['A', 'B', 'C', 'D'] as const;

export const OstQuestionModal: React.FC<OstQuestionModalProps> = ({
  topic,
  question,
  headerTitle,
  rewardLabel,
  stepCurrent,
  stepTotal,
  onComplete,
  onCancel,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [choiceOrder, setChoiceOrder] = useState<number[]>([0, 1, 2, 3]);

  // Reset local selection and shuffle choices whenever a question changes
  useEffect(() => {
    setSelectedIdx(null);
    setShowHint(false);
    const nextOrder = [0, 1, 2, 3];
    for (let i = nextOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nextOrder[i], nextOrder[j]] = [nextOrder[j], nextOrder[i]];
    }
    setChoiceOrder(nextOrder);
  }, [question.id, stepCurrent]);

  const displayChoices = choiceOrder.map((origIdx) => question.choices[origIdx]);
  const displayCorrectIndex = choiceOrder.indexOf(question.correctIndex);

  const submitted = selectedIdx !== null;
  const isCorrect = selectedIdx === displayCorrectIndex;
  const hasMoreSteps = Boolean(stepCurrent && stepTotal && stepCurrent < stepTotal && isCorrect);

  const handleSelect = (idx: number) => {
    if (submitted) return;
    setSelectedIdx(idx);
    if (idx === displayCorrectIndex) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!submitted) {
        if (e.key === 'Escape' && onCancel) {
          e.preventDefault();
          onCancel();
          return;
        }
        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined) {
          e.preventDefault();
          handleSelect(idx);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onComplete(isCorrect);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitted, isCorrect, onComplete, onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ost-question-title"
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-xl border border-sky-400/30 bg-[#0f2236] shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-700/80 bg-[#0b1929]">
          <div>
            <div className="text-xs font-medium text-sky-300 flex items-center gap-2">
              <span>Topic {topic.number} of 11</span>
              <span aria-hidden="true">·</span>
              <span>{topic.title}</span>
              {stepCurrent && stepTotal && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-300 font-semibold font-mono-num">
                    Question {stepCurrent} of {stepTotal}
                  </span>
                </>
              )}
            </div>
            <h2 id="ost-question-title" className="font-display text-2xl font-bold text-white tracking-tight mt-0.5">
              {headerTitle}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-slate-400">Reward</div>
              <div className="text-sm font-semibold text-amber-300">{rewardLabel}</div>
            </div>
            {onCancel && !submitted && (
              <button
                type="button"
                onClick={onCancel}
                className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Step Away
              </button>
            )}
          </div>
        </div>

        {/* Multi-question progress bar */}
        {stepCurrent && stepTotal && stepTotal > 1 && (
          <div className="px-5 pt-3 flex items-center gap-1.5">
            {Array.from({ length: stepTotal }).map((_, i) => {
              const stepNum = i + 1;
              const filled = stepNum < stepCurrent || (stepNum === stepCurrent && submitted && isCorrect);
              const active = stepNum === stepCurrent && !filled;
              return (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    filled ? 'bg-emerald-400' : active ? 'bg-sky-400' : 'bg-slate-700'
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="text-base sm:text-lg leading-relaxed text-slate-100 font-medium">
            <RichMathText text={question.prompt} />
          </div>

          {question.visual && <QuestionVisual visual={question.visual} />}

          {/* Hint toggle */}
          {!submitted && (
            <div>
              {!showHint ? (
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors py-1.5 px-3 rounded-lg border border-amber-400/30 bg-amber-500/10"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Show Playbook Strategy Hint</span>
                </button>
              ) : (
                <div className="rounded-lg border border-amber-400/30 bg-amber-950/30 px-4 py-3 text-sm text-amber-100 leading-relaxed">
                  <span className="font-semibold text-amber-300 mr-1.5">Playbook Tip:</span>
                  <RichMathText text={question.hint} />
                </div>
              )}
            </div>
          )}

          {/* Choices */}
          <div className="grid grid-cols-1 gap-2.5 pt-1">
            {displayChoices.map((choice, idx) => {
              const isSelected = selectedIdx === idx;
              const isRightChoice = idx === displayCorrectIndex;

              let btnStyle =
                'border-slate-700 bg-slate-900/70 hover:bg-slate-800/90 hover:border-sky-400/60 text-slate-100';
              if (submitted) {
                if (isRightChoice) {
                  btnStyle = 'border-emerald-400 bg-emerald-950/50 text-emerald-100';
                } else if (isSelected && !isRightChoice) {
                  btnStyle = 'border-rose-400 bg-rose-950/50 text-rose-100';
                } else {
                  btnStyle = 'border-slate-800 bg-slate-900/40 text-slate-400 opacity-75';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleSelect(idx)}
                  className={`w-full min-h-[48px] text-left px-4 py-3 rounded-lg border transition-all duration-150 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${btnStyle}`}
                >
                  <div className="flex items-center gap-3 text-sm sm:text-base leading-snug">
                    <span className="font-mono-num text-xs font-bold w-6 h-6 rounded flex items-center justify-center bg-slate-800 border border-slate-600 text-slate-200 shrink-0">
                      {CHOICE_KEYS[idx]}
                    </span>
                    <span className="py-0.5">
                      <RichMathText text={choice} />
                    </span>
                  </div>
                  {submitted && isRightChoice && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Correct</span>
                    </span>
                  )}
                  {submitted && isSelected && !isRightChoice && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-300 shrink-0">
                      <XCircle className="w-4 h-4" />
                      <span>Incorrect</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Continue */}
          {submitted && (
            <div
              className={`rounded-lg border p-4 space-y-3 ${
                isCorrect
                  ? 'border-emerald-500/40 bg-emerald-950/30'
                  : 'border-rose-500/40 bg-rose-950/30'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-semibold text-sm">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span className="text-emerald-200">
                        {hasMoreSteps
                          ? `Correct! (${stepCurrent}/${stepTotal} completed)`
                          : `Correct! Unlocked: ${rewardLabel}`}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-400" />
                      <span className="text-rose-200">Not quite — review the Playbook step below</span>
                    </>
                  )}
                </div>
              </div>

              <div className="text-sm text-slate-200 leading-relaxed">
                <RichMathText text={question.explanation} />
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => onComplete(isCorrect)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <span>{hasMoreSteps ? 'Next Question' : 'Return to Battle'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
