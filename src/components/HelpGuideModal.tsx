import React from 'react';
import {
  Axe,
  BookOpen,
  Coins,
  Compass,
  Flame,
  Heart,
  HelpCircle,
  Shield,
  Sparkles,
  Trees,
  X,
} from 'lucide-react';

interface HelpGuideModalProps {
  onClose: () => void;
  onOpenPlaybook: () => void;
}

export const HelpGuideModal: React.FC<HelpGuideModalProps> = ({
  onClose,
  onOpenPlaybook,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-guide-title"
    >
      <div className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-xl border border-slate-700 bg-[#0d1e30] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-700 bg-[#091523]">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <h2
                id="help-guide-title"
                className="font-display text-2xl font-bold text-white tracking-tight"
              >
                Survivor Field Guide
              </h2>
              <p className="text-xs text-slate-400">
                Controls, healing, Meat Market trading, and camp upgrade progression
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Help Guide"
            className="w-10 h-10 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 text-sm text-slate-200">
          {/* Controls & Combat */}
          <section className="rounded-lg border border-slate-700/80 bg-slate-900/60 p-4 space-y-2.5">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-white">
              <Axe className="w-4 h-4 text-sky-400" />
              <h3>Controls, Hunting &amp; Woodcutting</h3>
            </div>
            <ul className="space-y-1.5 text-slate-300 leading-relaxed list-disc pl-5">
              <li>
                <span className="text-white font-semibold">Move:</span> Use{' '}
                <span className="font-mono-num text-sky-300">WASD</span>, Arrow keys, or press and drag anywhere on the screen.
              </li>
              <li>
                <span className="text-white font-semibold">Hunt Beasts:</span> Your spinning axe ring automatically slices Polar Bears, Wolves, and Armored Bears for <span className="text-red-300 font-semibold">Meat</span>.
              </li>
              <li>
                <span className="text-white font-semibold">Chop Pines:</span> Walk next to snow-capped pine trees inside your territory boundary to chop them for <span className="text-amber-300 font-semibold">Wood</span> (cut stumps regrow over time).
              </li>
            </ul>
          </section>

          {/* Recovering Health & Warmth */}
          <section className="rounded-lg border border-slate-700/80 bg-slate-900/60 p-4 space-y-2.5">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-white">
              <Heart className="w-4 h-4 text-rose-400" />
              <h3>How to Recover Health &amp; Warmth</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
              <div className="rounded-lg border border-slate-800 bg-[#091523]/80 p-3 space-y-1">
                <div className="font-semibold text-amber-300 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Campfire Warmth Ring</span>
                </div>
                <p className="text-slate-300">
                  Stand inside the dashed orange circle around the camp fire to heal continuously (+11 to +29 HP/s) and refill Warmth.
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#091523]/80 p-3 space-y-1">
                <div className="font-semibold text-sky-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>OST Crates &amp; Wave Bosses</span>
                </div>
                <p className="text-slate-300">
                  Answering an OST Supply Crate or Wave Boss question correctly restores <span className="text-white font-semibold">+40 HP</span> and <span className="text-white font-semibold">100% Warmth</span>.
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#091523]/80 p-3 space-y-1">
                <div className="font-semibold text-rose-300 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5" />
                  <span>Furnace Upgrades</span>
                </div>
                <p className="text-slate-300">
                  Every Furnace level-up permanently adds <span className="text-white font-semibold">+30 Max HP</span>, expands your warmth ring, and heals <span className="text-white font-semibold">+45 HP</span>.
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#091523]/80 p-3 space-y-1">
                <div className="font-semibold text-yellow-300 flex items-center gap-1.5">
                  <Coins className="w-3.5 h-3.5" />
                  <span>Meat Market Lv. 3+</span>
                </div>
                <p className="text-slate-300">
                  Once your Meat Market is Lv. 3+, selling Meat at the stall also restores HP and Warmth with every sale.
                </p>
              </div>
            </div>
          </section>

          {/* Meat Market & Camp Upgrades */}
          <section className="rounded-lg border border-slate-700/80 bg-slate-900/60 p-4 space-y-3">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-white">
              <Shield className="w-4 h-4 text-emerald-400" />
              <h3>Camp Upgrades &amp; Market Trading</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Stand on any dashed camp pad when you have enough <span className="text-red-300 font-semibold">Meat</span> and <span className="text-amber-300 font-semibold">Wood</span>, then answer <span className="text-sky-300 font-semibold">1–3 Algebra 1 OST questions</span> to level it up. Use <span className="text-white font-semibold">Step Away</span> anytime if you step onto a pad by mistake.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded border border-slate-800 bg-[#091523]/70 px-3 py-2">
                <span className="font-bold text-white">Axe Forge (Max 8):</span> Adds orbiting axes, spin speed, axe damage &amp; chopping power.
              </div>
              <div className="rounded border border-slate-800 bg-[#091523]/70 px-3 py-2">
                <span className="font-bold text-white">Furnace (Max 7):</span> Boosts Max HP, warmth ring radius &amp; campfire healing speed.
              </div>
              <div className="rounded border border-slate-800 bg-[#091523]/70 px-3 py-2">
                <span className="font-bold text-white">Watchtower (Max 6):</span> Auto-fires frost bolts at beasts around camp.
              </div>
              <div className="rounded border border-slate-800 bg-[#091523]/70 px-3 py-2">
                <span className="font-bold text-white">Ally Hunter (Max 5):</span> Patrolling ranger who shoots arrows at nearby enemies.
              </div>
              <div className="rounded border border-slate-800 bg-[#091523]/70 px-3 py-2">
                <span className="font-bold text-sky-300 inline-flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" />
                  Expand Land (Max 8):
                </span>{' '}
                Pushes back the frontier, reveals richer outer pine groves &amp; drops an OST Crate.
              </div>
              <div className="rounded border border-slate-800 bg-[#091523]/70 px-3 py-2">
                <span className="font-bold text-yellow-300 inline-flex items-center gap-1">
                  <Trees className="w-3.5 h-3.5" />
                  Meat Market (Max 6):
                </span>{' '}
                Raises Gold (+5G → +20G) &amp; score per Meat sold, plus Buy Wood rate (8 → 18W per 10G).
              </div>
            </div>
          </section>

          {/* OST Questions & Switching Topics */}
          <section className="rounded-lg border border-slate-700/80 bg-slate-900/60 p-4 space-y-2">
            <div className="font-display text-xl font-bold text-white">
              OST Questions, Timer &amp; Switching Topics
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              An OST Blizzard Check triggers automatically every <span className="font-mono-num text-amber-300">2:00</span>, and defeating each wave&apos;s <span className="text-orange-300 font-semibold">Alpha Frost Bear</span> awards a Wave Boss challenge (+2 Axes &amp; +350 pts). You can switch topics or toggle between <span className="text-white font-semibold">All 11 Topics (Progression)</span> and <span className="text-white font-semibold">Single Topic</span> anytime from the <span className="text-white font-semibold">Pause</span> menu.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-slate-700 bg-[#091523]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPlaybook();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-sky-400/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-200 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open Algebra 1 OST Math Notes</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap"
          >
            Got It — Back to Camp
          </button>
        </div>
      </div>
    </div>
  );
};
