import React, { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  applyNodeChanges,
  applyEdgeChanges,
  type NodeChange,
  type EdgeChange,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useAppStore } from "@/store";
import SolarPanelNode from "@/components/nodes/SolarPanelNode";

const FlowCanvas: React.FC = () => {
  const nodes = useAppStore((s) => s.nodes);
  const edges = useAppStore((s) => s.edges);
  const setGraph = useAppStore((s) => s.setGraph);
  const predictedTopology = useAppStore((s) => s.predictedTopology);

  const nodeTypes = useMemo(() => ({ solarPanel: SolarPanelNode }), []);
  const onNodesChange = (changes: NodeChange[]) => {
    setGraph(applyNodeChanges(changes, nodes), edges);
  };
  const onEdgesChange = (changes: EdgeChange[]) => {
    setGraph(nodes, applyEdgeChanges(changes, edges));
  };

  // Debug: log current state
  console.log(
    "FlowCanvas render - nodes:",
    nodes.length,
    "edges:",
    edges.length
  );
  console.log("Edges:", edges);

  return (
    <div className="w-full h-full relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 overflow-hidden">
      {/* Enhanced debug panel */}
      <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-slate-200 p-3 text-sm max-w-xs">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <h3 className="font-semibold text-slate-700 text-xs">
            Network Status
          </h3>
        </div>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Solar Panels:</span>
            <span className="font-semibold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-full">
              {nodes.length}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Connections:</span>
            <span className="font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full">
              {edges.length}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Topology:</span>
            <span className="font-semibold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded-full capitalize text-xs">
              {predictedTopology || "None"}
            </span>
          </div>
        </div>
      </div>

      {/* Topology indicator */}
      {edges.length > 0 && predictedTopology && (
        <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-lg p-3">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <div className="text-xs font-semibold">Active</div>
              <div className="text-xs opacity-90 capitalize">
                {predictedTopology}
              </div>
            </div>
          </div>
        </div>
      )}

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        defaultEdgeOptions={{ animated: true, style: { strokeWidth: 3 } }}
        proOptions={{ hideAttribution: true }}
        className="bg-transparent w-full h-full"
        minZoom={0.3}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 0.7 }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={2}
          className="opacity-20"
          color="#3b82f6"
        />
        <Controls
          className="!bg-white/90 !border !border-slate-200 !rounded-lg !shadow-lg !backdrop-blur-sm"
          showZoom={true}
          showFitView={true}
          showInteractive={true}
        />
        <MiniMap
          className="!bg-white/90 !border !border-slate-200 !rounded-lg !shadow-lg !backdrop-blur-sm !w-32 !h-24"
          nodeColor={(node) => {
            if (node.type === "solarPanel") return "#3b82f6";
            return "#64748b";
          }}
          maskColor="rgba(59, 130, 246, 0.1)"
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
};

export default FlowCanvas;
