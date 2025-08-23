import React from "react";
import { useAppStore } from "@/store";

const numberPattern = /^\d*(?:\.\d*)?$/;

const ControlPanel: React.FC = () => {
  // Select each slice separately to keep stable snapshots (avoids React 19 warning / loops)
  const userFactors = useAppStore((s) => s.userFactors);
  const setUserFactors = useAppStore((s) => s.setUserFactors);
  const predictTopology = useAppStore((s) => s.predictTopology);
  const isPredicting = useAppStore((s) => s.isPredicting);
  const predictedTopology = useAppStore((s) => s.predictedTopology);
  const panelCount = useAppStore((s) => s.panelCount);
  const setPanelCount = useAppStore((s) => s.setPanelCount);

  const handleChange =
    (field: "temperature" | "irradiance") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      if (val === "" || numberPattern.test(val)) {
        setUserFactors({ [field]: val });
      }
    };

  const topologyColors = {
    series: { bg: "bg-red-50", border: "border-red-200", text: "text-red-700" },
    parallel: {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
    },
    tct: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
    sp: {
      bg: "bg-violet-50",
      border: "border-violet-200",
      text: "text-violet-700",
    },
    bl: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      text: "text-amber-700",
    },
  };

  const currentTopology = predictedTopology
    ? topologyColors[predictedTopology as keyof typeof topologyColors]
    : null;

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Input Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-4 flex-shrink-0">
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <svg
              className="w-4 h-4 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            <h2 className="text-base font-semibold text-slate-800">
              Environmental Data
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            Configure conditions for optimal topology prediction
          </p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              🔢 Panel Count
            </label>
            <input
              type="number"
              min={2}
              max={20}
              value={panelCount}
              onChange={(e) =>
                setPanelCount(parseInt(e.target.value || "5", 10))
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <p className="text-[10px] mt-1 text-slate-500">
              Exactly 5 will produce Bridge-Linked layout; other counts fallback
              to best-fit (series when incompatible).
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              🌡️ Ambient Temperature
            </label>
            <div className="relative">
              <input
                type="text"
                inputMode="decimal"
                value={userFactors.temperature}
                onChange={handleChange("temperature")}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="25.0"
              />
              <span className="absolute right-2 top-2 text-xs text-slate-500">
                °C
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              ☀️ Solar Irradiance
            </label>
            <div className="relative">
              <input
                type="text"
                inputMode="decimal"
                value={userFactors.irradiance}
                onChange={handleChange("irradiance")}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="850"
              />
              <span className="absolute right-2 top-2 text-xs text-slate-500">
                W/m²
              </span>
            </div>
          </div>

          <button
            onClick={predictTopology}
            disabled={isPredicting}
            className="w-full relative inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-xl"
          >
            {isPredicting ? (
              <>
                <span className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="h-4 w-4 animate-spin text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                </span>
                <span className="opacity-0">Analyzing...</span>
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Predict Topology
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-4 flex-1 overflow-y-auto">
        <div className="flex items-center gap-2 mb-3">
          <svg
            className="w-4 h-4 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="text-base font-semibold text-slate-800">
            Prediction Result
          </h3>
        </div>

        {predictedTopology ? (
          <div
            className={`rounded-lg border p-3 ${
              currentTopology?.bg || "bg-gray-50"
            } ${currentTopology?.border || "border-gray-200"}`}
          >
            <div className="flex items-center justify-between mb-1">
              <span
                className={`text-xs font-medium ${
                  currentTopology?.text || "text-gray-700"
                }`}
              >
                Recommended Topology
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  currentTopology?.bg || "bg-gray-50"
                } ${currentTopology?.text || "text-gray-700"}`}
              >
                {predictedTopology.toUpperCase()}
              </span>
            </div>
            <p
              className={`text-sm ${
                currentTopology?.text || "text-gray-700"
              } capitalize font-semibold`}
            >
              {predictedTopology === "sp"
                ? "Series-Parallel"
                : predictedTopology === "bl"
                ? "Bridge-Linked"
                : predictedTopology === "tct"
                ? "Total Cross-Tied"
                : predictedTopology}
            </p>
          </div>
        ) : (
          <div className="text-center py-6">
            <svg
              className="w-8 h-8 text-slate-300 mx-auto mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            <p className="text-xs text-slate-500">
              Run prediction to see optimal topology
            </p>
          </div>
        )}

        {/* Legend */}
        <div className="bg-slate-50 rounded-lg p-3 mt-4 border border-slate-200/60">
          <h4 className="text-xs font-medium text-slate-700 mb-2">
            Connection Colors
          </h4>
          <div className="grid grid-cols-1 gap-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-red-500 rounded"></div>
              <span className="text-slate-600">Series</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-green-500 rounded"></div>
              <span className="text-slate-600">Parallel</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-blue-500 rounded"></div>
              <span className="text-slate-600">Total Cross-Tied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-violet-500 rounded"></div>
              <span className="text-slate-600">Series-Parallel</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-amber-500 rounded"></div>
              <span className="text-slate-600">Bridge-Linked</span>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-xs text-slate-400 text-center mt-4">
          🔬 Simulated AI prediction for demonstration
        </p>
      </div>
    </div>
  );
};

export default ControlPanel;
