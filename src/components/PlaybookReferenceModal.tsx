import React from 'react';
import { X, BookOpen } from 'lucide-react';
import { OST_TOPICS } from '../data/ostTopics';
import { RichMathText } from './MathExpr';

interface PlaybookReferenceModalProps {
  onClose: () => void;
  activeTopicId?: string;
}

export const PlaybookReferenceModal: React.FC<PlaybookReferenceModalProps> = ({
  onClose,
  activeTopicId,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="playbook-guide-title"
    >
      <div className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-xl border border-slate-700 bg-[#0d1e30] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-[#091523]">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-sky-400" />
            <div>
              <h2 id="playbook-guide-title" className="font-display text-2xl font-bold text-white tracking-tight">
                Algebra 1 OST Playbook Guide
              </h2>
              <p className="text-xs text-slate-400">
                All 11 OST topics with formulas, vertical fractions, and Desmos test strategies
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Playbook Guide"
            className="w-10 h-10 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {OST_TOPICS.map((topic) => {
            const isCurrent = topic.id === activeTopicId;
            return (
              <section
                key={topic.id}
                className={`rounded-lg border p-4 space-y-2.5 ${
                  isCurrent
                    ? 'border-sky-400/60 bg-sky-950/30'
                    : 'border-slate-700/80 bg-slate-900/60'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white">
                    {String(topic.number).padStart(2, '0')}. {topic.title}
                  </h3>
                  <span className="text-xs text-slate-400">{topic.subtitle}</span>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-200 leading-relaxed list-disc pl-5">
                  {topic.playbookStrategy.map((tip, i) => (
                    <li key={i}>
                      <RichMathText text={tip} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
