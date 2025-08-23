import React from "react";
import type { NodeProps } from "@xyflow/react";
import { Handle, Position } from "@xyflow/react";

interface SolarPanelDataShape {
  label?: string;
}

export const SolarPanelNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as SolarPanelDataShape | undefined;

  return (
    <div className="relative group">
      {/* Terminal handles (positive = red, negative = slate) */}
      {/* Positive OUT (top-right corner) */}
      <Handle
        id="pos-out"
        type="source"
        position={Position.Top}
        className="!w-3 !h-3 !bg-red-500 !border-2 !border-white !shadow-lg !opacity-0 group-hover:!opacity-100 !translate-x-16 -translate-y-2 rounded-full transition-opacity"
      />
      {/* Positive IN (top-left) */}
      <Handle
        id="pos-in"
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-red-400 !border-2 !border-white !shadow-lg !opacity-0 group-hover:!opacity-100 -translate-x-16 -translate-y-2 rounded-full transition-opacity"
      />
      {/* Negative OUT (bottom-right) */}
      <Handle
        id="neg-out"
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-slate-600 !border-2 !border-white !shadow-lg !opacity-0 group-hover:!opacity-100 !translate-x-16 translate-y-2 rounded-full transition-opacity"
      />
      {/* Negative IN (bottom-left) */}
      <Handle
        id="neg-in"
        type="target"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-slate-500 !border-2 !border-white !shadow-lg !opacity-0 group-hover:!opacity-100 -translate-x-16 translate-y-2 rounded-full transition-opacity"
      />

      <div className="rounded-xl shadow-lg bg-gradient-to-br from-white to-slate-50 border border-slate-200/60 p-4 flex flex-col items-center w-[200px] select-none transition-all duration-300 hover:shadow-xl hover:scale-105 hover:border-blue-300">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-slate-700">
            {d?.label ?? "Panel"}
          </span>
          <div className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
            Active
          </div>
        </div>

        <div className="relative">
          <svg
            width="160"
            height="90"
            viewBox="0 0 160 90"
            className="drop-shadow-md"
            role="img"
            aria-label="Solar panel"
          >
            <defs>
              <linearGradient
                id={`panelGrad-${d?.label || "default"}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="50%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient
                id={`cellGrad-${d?.label || "default"}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="30%" stopColor="#2563eb" />
                <stop offset="70%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#1e40af" />
              </linearGradient>
              <filter id={`glow-${d?.label || "default"}`}>
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Main panel body */}
            <rect
              x="1"
              y="1"
              width="158"
              height="88"
              rx="6"
              fill={`url(#panelGrad-${d?.label || "default"})`}
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Solar cells grid with improved layout */}
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 6 }).map((_, col) => {
                const cellWidth = 22;
                const cellHeight = 16;
                const gap = 3;
                const xOffset = 8 + col * (cellWidth + gap);
                const yOffset = 8 + row * (cellHeight + gap);

                return (
                  <rect
                    key={`${row}-${col}`}
                    x={xOffset}
                    y={yOffset}
                    width={cellWidth}
                    height={cellHeight}
                    fill={`url(#cellGrad-${d?.label || "default"})`}
                    stroke="#1e40af"
                    strokeWidth="0.5"
                    rx="2"
                    filter={`url(#glow-${d?.label || "default"})`}
                    className="opacity-90"
                  />
                );
              })
            )}

            {/* Metallic frame highlighting */}
            <rect
              x="1"
              y="1"
              width="158"
              height="88"
              rx="6"
              fill="none"
              stroke="url(#frameGrad)"
              strokeWidth="1"
            />

            {/* Corner reinforcements */}
            <circle cx="10" cy="10" r="2" fill="#64748b" />
            <circle cx="150" cy="10" r="2" fill="#64748b" />
            <circle cx="10" cy="80" r="2" fill="#64748b" />
            <circle cx="150" cy="80" r="2" fill="#64748b" />

            {/* Glass reflection effect */}
            <rect
              x="1"
              y="1"
              width="158"
              height="30"
              rx="6"
              fill="url(#reflectionGrad)"
              opacity="0.1"
            />

            <defs>
              <linearGradient id="frameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <linearGradient
                id="reflectionGrad"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="white" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>

          {/* Power indicator & terminal legend overlay */}
          <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-[10px] px-2 py-1 rounded-full shadow-md font-medium tracking-wide">
            ⚡ ON
          </div>
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="flex items-center gap-1 text-[10px] bg-white/80 px-1.5 py-0.5 rounded border border-slate-200">
              <span className="w-2 h-2 bg-red-500 inline-block rounded-sm" /> +
            </span>
            <span className="flex items-center gap-1 text-[10px] bg-white/80 px-1.5 py-0.5 rounded border border-slate-200">
              <span className="w-2 h-2 bg-slate-600 inline-block rounded-sm" />{" "}
              -
            </span>
          </div>
        </div>

        {/* Status bar */}
        <div className="mt-3 w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div className="bg-gradient-to-r from-green-400 to-blue-500 h-full w-4/5 rounded-full transition-all duration-1000"></div>
        </div>
        <span className="text-xs text-slate-500 mt-1">Efficiency: 80%</span>
      </div>
    </div>
  );
};

export default SolarPanelNode;
