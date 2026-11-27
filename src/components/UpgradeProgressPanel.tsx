import React, { useState } from 'react';
import {
  Axe,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Compass,
  Flame,
  Hammer,
  Shield,
  Users,
} from 'lucide-react';
import {
  CAMP_UPGRADE_CONFIGS,
  CampUpgrades,
  getRequiredOstQuestions,
  getUpgradeCost,
} from '../data/campUpgrades';

interface UpgradeProgressPanelProps {
  meat: number;
  wood: number;
  upgrades: CampUpgrades;
  padQuestionsDone: Record<keyof CampUpgrades, number>;
}

const PAD_ICONS: Record<keyof CampUpgrades, React.ReactNode> = {
  axeLevel: <Axe className="w-3.5 h-3.5 text-sky-300 shrink-0" />,
  furnaceLevel: <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0" />,
  towerLevel: <Shield className="w-3.5 h-3.5 text-cyan-300 shrink-0" />,
  allyLevel: <Users className="w-3.5 h-3.5 text-teal-300 shrink-0" />,
  territoryLevel: <Compass className="w-3.5 h-3.5 text-sky-400 shrink-0" />,
  marketLevel: <Coins className="w-3.5 h-3.5 text-yellow-400 shrink-0" />,
};

export const UpgradeProgressPanel: React.FC<UpgradeProgressPanelProps> = ({
  meat,
  wood,
  upgrades,
  padQuestionsDone,
}) => {
  // Start expanded on larger screens so players immediately see M & W progress bars
  const [expanded, setExpanded] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  const items = CAMP_UPGRADE_CONFIGS.map((cfg) => {
    const lvl = upgrades[cfg.key];
    const maxed = lvl >= cfg.maxLevel;
    const cost = getUpgradeCost(cfg, lvl);
    const reqQs = getRequiredOstQuestions(lvl);
    const doneQs = padQuestionsDone[cfg.key] ?? 0;

    const meatPct = maxed ? 100 : Math.min(100, Math.round((meat / cost.meat) * 100));
    const woodPct = maxed ? 100 : Math.min(100, Math.round((wood / cost.wood) * 100));
    const meatReady = maxed || meat >= cost.meat;
    const woodReady = maxed || wood >= cost.wood;
    const ready = !maxed && meatReady && woodReady;

    const combinedPct = maxed
      ? 100
      : Math.round(
          (Math.min(1, meat / cost.meat) * 0.5 + Math.min(1, wood / cost.wood) * 0.5) * 100
        );

    return {
      cfg,
      lvl,
      maxed,
      cost,
      reqQs,
      doneQs,
      meatPct,
      woodPct,
      meatReady,
      woodReady,
      ready,
      combinedPct,
    };
  });

  const readyCount = items.filter((i) => i.ready).length;

  // Closest non-maxed item for compact collapsed preview
  const closestItem = items
    .filter((i) => !i.maxed)
    .sort((a, b) => b.combinedPct - a.combinedPct)[0];

  return (
    <div className="pointer-events-auto absolute bottom-3 right-3 z-20 flex flex-col items-end gap-1.5 max-w-[calc(100vw-24px)]">
      {expanded && (
        <div className="w-[330px] sm:w-[410px] rounded-xl border border-slate-700/90 bg-[#081320]/92 backdrop-blur-md p-2.5 shadow-2xl space-y-2">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-200">
              <Hammer className="w-3.5 h-3.5 text-amber-400" />
              <span>Camp Unlock &amp; Upgrade Progress</span>
            </div>
            <span className="text-[10px] font-mono-num text-slate-400">
              M = Meat · W = Wood
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[44vh] overflow-y-auto pr-0.5">
            {items.map(
              ({
                cfg,
                lvl,
                maxed,
                cost,
                reqQs,
                doneQs,
                meatPct,
                woodPct,
                meatReady,
                woodReady,
                ready,
              }) => (
                <div
                  key={cfg.key}
                  className={`rounded-lg border px-2.5 py-2 transition-colors ${
                    ready
                      ? 'border-amber-400/75 bg-amber-500/12 shadow-[0_0_12px_rgba(250,204,21,0.18)]'
                      : maxed
                      ? 'border-emerald-500/40 bg-emerald-950/25'
                      : 'border-slate-800 bg-slate-900/80'
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-1.5 mb-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {PAD_ICONS[cfg.key]}
                      <span className="text-xs font-bold text-white truncate">{cfg.label}</span>
                    </div>
                    {maxed ? (
                      <span className="text-[10px] font-mono-num font-bold text-emerald-300 shrink-0">
                        MAX Lv.{lvl}
                      </span>
                    ) : ready ? (
                      <span className="text-[10px] font-mono-num font-extrabold text-amber-300 shrink-0 flex items-center gap-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{lvl === 0 ? 'UNLOCK!' : 'READY!'}</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono-num font-semibold text-slate-400 shrink-0">
                        {lvl === 0 ? 'Locked → 1' : `Lv.${lvl} → ${lvl + 1}`}
                      </span>
                    )}
                  </div>

                  {/* Meat & Wood Progress Bars */}
                  {!maxed ? (
                    <div className="space-y-1 font-mono-num tabular-nums">
                      {/* Meat Progress */}
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <span
                          className={`w-3.5 font-bold shrink-0 ${
                            meatReady ? 'text-emerald-300' : 'text-red-300'
                          }`}
                          title="Meat required"
                        >
                          M
                        </span>
                        <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700/60">
                          <div
                            className={`h-full transition-all duration-150 ${
                              meatReady ? 'bg-emerald-400' : 'bg-red-500'
                            }`}
                            style={{ width: `${meatPct}%` }}
                          />
                        </div>
                        <span
                          className={`w-[44px] text-right font-semibold shrink-0 ${
                            meatReady ? 'text-emerald-300' : 'text-slate-200'
                          }`}
                        >
                          {Math.min(meat, cost.meat)}/{cost.meat}
                        </span>
                      </div>

                      {/* Wood Progress */}
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <span
                          className={`w-3.5 font-bold shrink-0 ${
                            woodReady ? 'text-emerald-300' : 'text-amber-300'
                          }`}
                          title="Wood required"
                        >
                          W
                        </span>
                        <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700/60">
                          <div
                            className={`h-full transition-all duration-150 ${
                              woodReady ? 'bg-emerald-400' : 'bg-amber-500'
                            }`}
                            style={{ width: `${woodPct}%` }}
                          />
                        </div>
                        <span
                          className={`w-[44px] text-right font-semibold shrink-0 ${
                            woodReady ? 'text-emerald-300' : 'text-slate-200'
                          }`}
                        >
                          {Math.min(wood, cost.wood)}/{cost.wood}
                        </span>
                      </div>

                      {/* Bottom row: Benefit + OST Qs */}
                      <div className="flex items-center justify-between pt-0.5 text-[10px]">
                        <span className="text-slate-400 truncate">{cfg.benefitText}</span>
                        <span
                          className={`font-semibold shrink-0 ml-1 ${
                            ready ? 'text-sky-300' : 'text-slate-400'
                          }`}
                        >
                          {doneQs > 0
                            ? `${doneQs}/${reqQs} Qs`
                            : `${reqQs} OST ${reqQs === 1 ? 'Q' : 'Qs'}`}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-[10px] text-emerald-200/80 flex items-center justify-between pt-0.5">
                      <span>{cfg.benefitText}</span>
                      <span className="font-semibold">Complete</span>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* Compact Summary Toggle Button */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-lg transition-colors ${
          readyCount > 0
            ? 'border-amber-400/70 bg-[#0d1f33]/95 text-amber-200 hover:bg-[#132b45]'
            : 'border-slate-700 bg-[#081320]/90 text-slate-200 hover:bg-slate-900'
        }`}
      >
        <Hammer className={`w-3.5 h-3.5 ${readyCount > 0 ? 'text-amber-400' : 'text-sky-300'}`} />
        <span className="font-mono-num tabular-nums">
          {readyCount > 0 ? (
            <span className="text-amber-300 font-bold">
              Upgrades · {readyCount} Ready!
            </span>
          ) : closestItem ? (
            <span>
              Next: {closestItem.cfg.shortLabel} ({Math.min(meat, closestItem.cost.meat)}/{closestItem.cost.meat}M ·{' '}
              {Math.min(wood, closestItem.cost.wood)}/{closestItem.cost.wood}W)
            </span>
          ) : (
            <span className="text-emerald-300">All Upgrades Maxed!</span>
          )}
        </span>
        {expanded ? (
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        ) : (
          <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
        )}
      </button>
    </div>
  );
};
