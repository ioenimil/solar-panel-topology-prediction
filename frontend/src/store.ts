import { create } from "zustand";
import type { Node, Edge } from "@xyflow/react";
import { MarkerType } from "@xyflow/react";

// Embedded topology simulation (removed external service import)
type TopologyKind = "tct" | "sp" | "bl" | "series";
const COLOR_MAP: Record<TopologyKind, string> = {
  tct: "#3b82f6",
  sp: "#8b5cf6",
  bl: "#f59e0b",
  series: "#ef4444",
};
let edgeSeq = 0;
const nextEdge = () => `e-${edgeSeq++}`;

const makeEdge = (
  source: string,
  target: string,
  sh: string,
  th: string,
  color: string,
  label?: string
): Edge => ({
  id: nextEdge(),
  source,
  target,
  sourceHandle: sh,
  targetHandle: th,
  animated: true,
  style: { stroke: color, strokeWidth: 3 },
  markerEnd: { type: MarkerType.ArrowClosed, color },
  label: label || sh.split("-")[0] + "→" + th.split("-")[0],
  labelStyle: { fontSize: 9, fontWeight: 600, fill: color },
  labelBgStyle: { fill: "#fff", fillOpacity: 0.85 },
});
const panel = (id: number, x: number, y: number, label?: string): Node => ({
  id: id.toString(),
  type: "solarPanel",
  position: { x, y },
  data: { label: label || `P${id}` },
});

// New series generator that supports any panel count (>=2)
function genSeries(count: number, color: string) {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const sx = 200;
  for (let i = 0; i < count; i++) nodes.push(panel(i + 1, 40 + i * sx, 120));
  for (let i = 1; i < count; i++)
    edges.push(
      makeEdge(
        i.toString(),
        (i + 1).toString(),
        "pos-out",
        "neg-in",
        color,
        "series"
      )
    );
  return { nodes, edges };
}

function genTCT(color: string, count: number) {
  // If fewer than 9 requested, fall back to series so we "deal with" chosen count cleanly
  if (count < 9) return genSeries(count, color);
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const sx = 220,
    sy = 170;
  let id = 1;
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++)
      nodes.push(panel(id++, 40 + c * sx, 40 + r * sy));
  const idx = (r: number, c: number) => (r * 3 + c + 1).toString();
  for (let c = 0; c < 3; c++)
    for (let r = 0; r < 2; r++)
      edges.push(
        makeEdge(idx(r, c), idx(r + 1, c), "pos-out", "neg-in", color, "series")
      );
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 2; c++) {
      const a = idx(r, c),
        b = idx(r, c + 1);
      edges.push(makeEdge(a, b, "pos-out", "pos-in", color, "tie+"));
      edges.push(makeEdge(a, b, "neg-out", "neg-in", color, "tie-"));
    }
  return { nodes, edges };
}
function genSP(color: string, count: number) {
  if (count < 6) return genSeries(count, color);
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const sy = 170,
    sx = 260;
  for (let r = 0; r < 3; r++) nodes.push(panel(r + 1, 40, 40 + r * sy));
  for (let r = 0; r < 3; r++) nodes.push(panel(r + 4, 40 + sx, 40 + r * sy));
  for (let r = 0; r < 2; r++) {
    edges.push(
      makeEdge(
        (r + 1).toString(),
        (r + 2).toString(),
        "pos-out",
        "neg-in",
        color,
        "series"
      )
    );
    edges.push(
      makeEdge(
        (r + 4).toString(),
        (r + 5).toString(),
        "pos-out",
        "neg-in",
        color,
        "series"
      )
    );
  }
  edges.push(makeEdge("1", "4", "pos-out", "pos-in", color, "parallel+"));
  edges.push(makeEdge("3", "6", "neg-out", "neg-in", color, "parallel-"));
  return { nodes, edges };
}
function genBL(color: string, count: number) {
  if (count !== 5) return genSeries(count, color);
  const nodes = [
    panel(1, 60, 120),
    panel(2, 300, 120),
    panel(3, 60, 300),
    panel(4, 300, 300),
    panel(5, 180, 210, "Bridge"),
  ];
  const edges: Edge[] = [];
  edges.push(makeEdge("1", "3", "pos-out", "neg-in", color, "series"));
  edges.push(makeEdge("2", "4", "pos-out", "neg-in", color, "series"));
  edges.push(makeEdge("1", "5", "pos-out", "neg-in", color, "bridge"));
  edges.push(makeEdge("2", "5", "pos-out", "pos-in", color, "bridge"));
  edges.push(makeEdge("5", "3", "pos-out", "neg-in", color, "bridge"));
  edges.push(makeEdge("5", "4", "neg-out", "pos-in", color, "bridge"));
  edges.push(makeEdge("1", "2", "pos-out", "pos-in", color, "tie+"));
  edges.push(makeEdge("3", "4", "neg-out", "neg-in", color, "tie-"));
  return { nodes, edges };
}
async function simulate(
  panelCount: number
): Promise<{ nodes: Node[]; edges: Edge[]; topology: TopologyKind }> {
  edgeSeq = 0;
  await new Promise((r) => setTimeout(r, 300));
  // If user wants 5 panels, prefer bridge (exactly 5) else random
  const pick: TopologyKind =
    panelCount === 5
      ? "bl"
      : (["tct", "sp", "bl", "series"][
          Math.floor(Math.random() * 4)
        ] as TopologyKind);
  const color = COLOR_MAP[pick];
  const res =
    pick === "tct"
      ? genTCT(color, panelCount)
      : pick === "sp"
      ? genSP(color, panelCount)
      : pick === "bl"
      ? genBL(color, panelCount)
      : genSeries(panelCount, color);
  return { ...res, topology: pick };
}

export interface UserFactors {
  temperature: string; // controlled input
  irradiance: string; // controlled input
}

interface StoreState {
  nodes: Node[];
  edges: Edge[];
  userFactors: UserFactors;
  panelCount: number;
  isPredicting: boolean;
  predictedTopology: string | null;
  setUserFactors: (partial: Partial<UserFactors>) => void;
  setPanelCount: (count: number) => void;
  setGraph: (nodes: Node[], edges: Edge[]) => void;
  predictTopology: () => Promise<void>;
  reset: () => void;
}

// Sample initial data to test edge visibility
// Start with 5-panel series preview
const { nodes: initialNodes, edges: initialEdges } = genSeries(
  5,
  COLOR_MAP.series
);

export const useAppStore = create<StoreState>((set, get) => ({
  nodes: initialNodes,
  edges: initialEdges,
  userFactors: { temperature: "", irradiance: "" },
  panelCount: 5,
  isPredicting: false,
  predictedTopology: "test-series",
  setUserFactors: (partial) =>
    set((state) => ({ userFactors: { ...state.userFactors, ...partial } })),
  setPanelCount: (count) =>
    set({ panelCount: Math.max(2, Math.min(20, count)) }),
  setGraph: (nodes, edges) => set({ nodes, edges }),
  reset: () =>
    set({
      nodes: genSeries(get().panelCount, COLOR_MAP.series).nodes,
      edges: genSeries(get().panelCount, COLOR_MAP.series).edges,
      isPredicting: false,
      predictedTopology: null,
      userFactors: { temperature: "", irradiance: "" },
    }),
  predictTopology: async () => {
    if (get().isPredicting) return;
    set({ isPredicting: true });
    try {
      const result = await simulate(get().panelCount);
      set({
        nodes: result.nodes,
        edges: result.edges,
        predictedTopology: result.topology,
        isPredicting: false,
      });
    } catch (e) {
      console.error(e);
      set({ isPredicting: false });
    }
  },
}));
