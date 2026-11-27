import React from 'react';
import { VisualData } from '../data/ostTopics';
import { RichMathText } from './MathExpr';

export const QuestionVisual: React.FC<{ visual: VisualData }> = ({ visual }) => {
  if (visual.type === 'table') {
    return (
      <div className="my-3 rounded-lg border border-slate-700 bg-slate-900/90 overflow-hidden">
        <div className="px-3 py-1.5 bg-slate-800/90 border-b border-slate-700 text-xs font-semibold text-sky-200 tracking-wide">
          {visual.title}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse tabular-nums">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/40 text-slate-300">
                {visual.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2 font-semibold">
                    <RichMathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-800 last:border-none">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-slate-100 font-mono-num">
                      {typeof cell === 'string' ? <RichMathText text={cell} /> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (visual.type === 'box_plot') {
    const width = 460;
    const rowH = 40;
    const padLeft = 74;
    const padRight = 20;
    const padTop = 16;
    const padBottom = 34;
    const height = padTop + visual.series.length * rowH + padBottom;
    const plotW = width - padLeft - padRight;
    const scaleX = (val: number) =>
      padLeft + ((val - visual.min) / (visual.max - visual.min)) * plotW;

    const ticks: number[] = [];
    for (let v = visual.min; v <= visual.max; v += visual.step) {
      ticks.push(v);
    }

    const axisY = padTop + visual.series.length * rowH + 6;

    return (
      <div className="my-3 rounded-lg border border-slate-700 bg-slate-900/95 p-3">
        <div className="text-xs font-semibold text-sky-200 mb-2">{visual.title}</div>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-56">
          {/* Vertical gridlines */}
          {ticks.map((t) => {
            const x = scaleX(t);
            return (
              <g key={t}>
                <line x1={x} y1={padTop} x2={x} y2={axisY} stroke="#334155" strokeDasharray="3 3" strokeWidth={1} />
                <line x1={x} y1={axisY} x2={x} y2={axisY + 5} stroke="#94a3b8" strokeWidth={1.5} />
                <text x={x} y={axisY + 18} textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  {t}
                </text>
              </g>
            );
          })}
          <line x1={padLeft} y1={axisY} x2={width - padRight} y2={axisY} stroke="#94a3b8" strokeWidth={1.5} />

          {/* Box plot rows */}
          {visual.series.map((s, idx) => {
            const cy = padTop + idx * rowH + rowH / 2;
            const xMin = scaleX(s.min);
            const xQ1 = scaleX(s.q1);
            const xMed = scaleX(s.median);
            const xQ3 = scaleX(s.q3);
            const xMax = scaleX(s.max);
            return (
              <g key={s.label}>
                <text x={padLeft - 8} y={cy + 4} textAnchor="end" fill="#e2e8f0" fontSize="11.5" fontWeight="600">
                  {s.label}
                </text>
                {/* Whiskers */}
                <line x1={xMin} y1={cy} x2={xQ1} y2={cy} stroke="#7dd3fc" strokeWidth={2} />
                <line x1={xQ3} y1={cy} x2={xMax} y2={cy} stroke="#7dd3fc" strokeWidth={2} />
                <line x1={xMin} y1={cy - 8} x2={xMin} y2={cy + 8} stroke="#7dd3fc" strokeWidth={2} />
                <line x1={xMax} y1={cy - 8} x2={xMax} y2={cy + 8} stroke="#7dd3fc" strokeWidth={2} />
                {/* Box */}
                <rect
                  x={xQ1}
                  y={cy - 11}
                  width={Math.max(2, xQ3 - xQ1)}
                  height={22}
                  fill="#0284c7"
                  fillOpacity={0.35}
                  stroke="#38bdf8"
                  strokeWidth={2}
                  rx={2}
                />
                {/* Median */}
                <line x1={xMed} y1={cy - 11} x2={xMed} y2={cy + 11} stroke="#fbbf24" strokeWidth={2.5} />
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.type === 'dot_plot') {
    const width = 460;
    const rowH = 66;
    const padLeft = 78;
    const padRight = 20;
    const padTop = 12;
    const height = padTop + visual.series.length * rowH + 14;
    const plotW = width - padLeft - padRight;
    const scaleX = (val: number) =>
      padLeft + ((val - visual.min) / (visual.max - visual.min)) * plotW;

    const ticks: number[] = [];
    for (let v = visual.min; v <= visual.max; v++) ticks.push(v);

    return (
      <div className="my-3 rounded-lg border border-slate-700 bg-slate-900/95 p-3">
        <div className="text-xs font-semibold text-sky-200 mb-2">{visual.title}</div>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-48">
          {visual.series.map((s, idx) => {
            const baseLineY = padTop + (idx + 1) * rowH - 18;
            return (
              <g key={s.label}>
                <text x={padLeft - 10} y={baseLineY - 12} textAnchor="end" fill="#e2e8f0" fontSize="11.5" fontWeight="600">
                  {s.label}
                </text>
                <line x1={padLeft - 6} y1={baseLineY} x2={width - padRight + 6} y2={baseLineY} stroke="#64748b" strokeWidth={1.5} />
                {ticks.map((v) => {
                  const x = scaleX(v);
                  const count = s.counts[v] || 0;
                  return (
                    <g key={v}>
                      <text x={x} y={baseLineY + 13} textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                        {v}
                      </text>
                      {Array.from({ length: count }).map((_, dIdx) => (
                        <circle
                          key={dIdx}
                          cx={x}
                          cy={baseLineY - 7 - dIdx * 10}
                          r={3.8}
                          fill="#38bdf8"
                          stroke="#e0f2fe"
                          strokeWidth={1}
                        />
                      ))}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // coord_graph
  const width = 420;
  const height = 220;
  const pad = { left: 42, right: 20, top: 18, bottom: 28 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const toPxX = (x: number) => pad.left + ((x - visual.xMin) / (visual.xMax - visual.xMin)) * plotW;
  const toPxY = (y: number) => pad.top + plotH - ((y - visual.yMin) / (visual.yMax - visual.yMin)) * plotH;

  const xTicks: number[] = [];
  const xStep = visual.xMax - visual.xMin > 10 ? 2 : 1;
  for (let x = Math.ceil(visual.xMin); x <= Math.floor(visual.xMax); x += xStep) xTicks.push(x);

  const yTicks: number[] = [];
  const ySpan = visual.yMax - visual.yMin;
  const yStep = ySpan > 15 ? 4 : ySpan > 8 ? 2 : 1;
  for (let y = Math.ceil(visual.yMin); y <= Math.floor(visual.yMax); y += yStep) yTicks.push(y);

  // Build parabola path if provided
  let parabolaPath = '';
  if (visual.parabola) {
    const { a, b, c } = visual.parabola;
    const pts: string[] = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const x = visual.xMin + (i / steps) * (visual.xMax - visual.xMin);
      const y = a * x * x + b * x + c;
      if (y >= visual.yMin - 2 && y <= visual.yMax + 2) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toPxX(x).toFixed(1)} ${toPxY(y).toFixed(1)}`);
      }
    }
    parabolaPath = pts.join(' ');
  }

  return (
    <div className="my-3 rounded-lg border border-slate-700 bg-slate-900/95 p-3">
      <div className="text-xs font-semibold text-sky-200 mb-1.5">{visual.title}</div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-56">
        {/* Grid */}
        {xTicks.map((x) => (
          <g key={`gx-${x}`}>
            <line x1={toPxX(x)} y1={pad.top} x2={toPxX(x)} y2={pad.top + plotH} stroke="#1e293b" strokeWidth={1} />
            <text x={toPxX(x)} y={height - 8} textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
              {x}
            </text>
          </g>
        ))}
        {yTicks.map((y) => (
          <g key={`gy-${y}`}>
            <line x1={pad.left} y1={toPxY(y)} x2={pad.left + plotW} y2={toPxY(y)} stroke="#1e293b" strokeWidth={1} />
            <text x={pad.left - 8} y={toPxY(y) + 3.5} textAnchor="end" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
              {y}
            </text>
          </g>
        ))}

        {/* Axes */}
        {visual.yMin <= 0 && visual.yMax >= 0 && (
          <line x1={pad.left} y1={toPxY(0)} x2={pad.left + plotW} y2={toPxY(0)} stroke="#64748b" strokeWidth={1.6} />
        )}
        {visual.xMin <= 0 && visual.xMax >= 0 && (
          <line x1={toPxX(0)} y1={pad.top} x2={toPxX(0)} y2={pad.top + plotH} stroke="#64748b" strokeWidth={1.6} />
        )}

        {/* Lines */}
        {visual.lines?.map((ln, idx) => {
          const x1 = visual.xMin;
          const y1 = ln.m * x1 + ln.b;
          const x2 = visual.xMax;
          const y2 = ln.m * x2 + ln.b;
          return (
            <line
              key={idx}
              x1={toPxX(x1)}
              y1={toPxY(y1)}
              x2={toPxX(x2)}
              y2={toPxY(y2)}
              stroke={ln.color || '#38bdf8'}
              strokeWidth={2.5}
              strokeDasharray={ln.dashed ? '5 4' : undefined}
            />
          );
        })}

        {/* Parabola */}
        {parabolaPath && (
          <path d={parabolaPath} fill="none" stroke="#38bdf8" strokeWidth={2.6} strokeLinecap="round" />
        )}

        {/* Points */}
        {visual.points?.map((pt, idx) => (
          <g key={idx}>
            <circle cx={toPxX(pt.x)} cy={toPxY(pt.y)} r={4.5} fill="#fbbf24" stroke="#0f172a" strokeWidth={1.5} />
            {pt.label && (
              <text
                x={toPxX(pt.x) + 7}
                y={toPxY(pt.y) - 6}
                fill="#fde68a"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {pt.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};
