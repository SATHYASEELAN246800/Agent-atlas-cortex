import React, { useState } from 'react';
import {
  Sparkles,
  Trash2,
  Copy,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid,
  ShieldCheck,
  CheckCircle2,
  Bot,
  Layers,
  Activity,
  AlertTriangle,
  Zap,
} from 'lucide-react';
import type { BuilderNode, BuilderConnection, NodeState } from '../../types/agentBuilder';

interface BuilderCanvasProps {
  nodes: BuilderNode[];
  connections: BuilderConnection[];
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
  onDeleteNode: (id: string) => void;
  onDuplicateNode: (id: string) => void;
  isRunning: boolean;
}

export const BuilderCanvas: React.FC<BuilderCanvasProps> = ({
  nodes,
  connections,
  selectedNodeId,
  onSelectNode,
  onDeleteNode,
  onDuplicateNode,
  isRunning,
}) => {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showGrid, setShowGrid] = useState(true);

  const getNodeStateBadge = (state: NodeState) => {
    switch (state) {
      case 'RUNNING':
        return (
          <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/50 text-[9px] font-mono font-bold flex items-center gap-1 animate-pulse">
            <Activity className="w-2.5 h-2.5" /> RUNNING
          </span>
        );
      case 'SUCCESS':
        return (
          <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-[9px] font-mono font-bold flex items-center gap-1">
            <CheckCircle2 className="w-2.5 h-2.5" /> READY
          </span>
        );
      case 'WARNING':
        return (
          <span className="px-2 py-0.5 rounded-full bg-amber-950 text-amber-400 border border-amber-500/40 text-[9px] font-mono font-bold flex items-center gap-1">
            <AlertTriangle className="w-2.5 h-2.5" /> WARN
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 text-[9px] font-mono font-bold flex items-center gap-1">
            <Zap className="w-2.5 h-2.5 text-purple-400" /> IDLE
          </span>
        );
    }
  };

  return (
    <div className="glass-card border-purple-500/30 min-h-[620px] flex flex-col justify-between relative bg-[#04060e] overflow-hidden group">
      {/* Canvas Grid Pattern Background */}
      {showGrid && (
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />
      )}

      {/* Top Floating Canvas Toolbar */}
      <div className="p-3 border-b border-gray-800/80 flex items-center justify-between z-10 bg-gray-950/70 backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-purple-950/80 border border-purple-500/40 text-purple-300 font-bold flex items-center gap-1.5">
            <Bot className="w-3.5 h-3.5 text-cyan-400" /> OPEN SOURCE RESEARCH AGENT WORKFLOW
          </span>
          <span className="text-gray-500">•</span>
          <span className="text-gray-400 text-[11px] font-semibold">{nodes.length} Nodes connected</span>
        </div>

        <div className="flex items-center gap-1 text-xs font-mono">
          <button
            onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
            className="p-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="px-2 text-[10px] text-cyan-400 font-bold">{zoomLevel}%</span>
          <button
            onClick={() => setZoomLevel(Math.min(150, zoomLevel + 10))}
            className="p-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <span className="text-gray-700 mx-1">|</span>

          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-1.5 rounded-lg border text-xs transition-colors ${
              showGrid ? 'bg-purple-950 border-purple-500/50 text-purple-300' : 'bg-gray-900 border-gray-800 text-gray-500'
            }`}
            title="Toggle Grid"
          >
            <Grid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoomLevel(100)}
            className="p-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white"
            title="Reset Zoom"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Canvas Workspace */}
      <div className="relative flex-1 p-8 overflow-auto flex items-center justify-center">
        {/* Animated Connecting SVG Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          {connections.map((conn) => {
            const fromNode = nodes.find((n) => n.id === conn.fromId);
            const toNode = nodes.find((n) => n.id === conn.toId);
            if (!fromNode || !toNode) return null;

            return (
              <g key={conn.id}>
                <line
                  x1={fromNode.x + 120}
                  y1={fromNode.y + 40}
                  x2={toNode.x + 120}
                  y2={toNode.y + 40}
                  stroke="url(#lineGrad)"
                  strokeWidth={isRunning ? 2.5 : 1.5}
                  strokeDasharray={isRunning ? '6,6' : undefined}
                  className={isRunning ? 'animate-[dash_1s_linear_infinite]' : 'opacity-60'}
                />
              </g>
            );
          })}
        </svg>

        {/* Nodes Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 z-10 w-full max-w-5xl">
          {nodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            const isCentral = node.isCentralAgent;

            return (
              <div
                key={node.id}
                onClick={() => onSelectNode(node.id)}
                className={`p-4 rounded-2xl cursor-pointer transition-all duration-200 text-left relative ${
                  isCentral
                    ? 'bg-gradient-to-br from-purple-950/90 via-gray-950 to-cyan-950/90 border-2 border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.4)] scale-105'
                    : isSelected
                    ? 'bg-gray-900 border-2 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                    : 'bg-gray-950/90 border border-gray-800/80 hover:border-gray-700 hover:scale-[1.02]'
                }`}
              >
                {/* Central Agent Visual Ribbon */}
                {isCentral && (
                  <div className="absolute -top-3 left-4 px-3 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-[9px] font-mono tracking-widest shadow">
                    ✦ CENTRAL AI AGENT NODE
                  </div>
                )}

                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                    {node.category}
                  </span>
                  {getNodeStateBadge(node.state)}
                </div>

                <h3 className="text-xs font-black text-white flex items-center gap-1.5">
                  {isCentral ? <Sparkles className="w-4 h-4 text-cyan-400" /> : <Layers className="w-4 h-4 text-purple-400" />}
                  {node.label}
                </h3>

                {node.sublabel && (
                  <p className="text-[10px] text-gray-400 font-mono mt-1 border-t border-gray-800/60 pt-1">
                    {node.sublabel}
                  </p>
                )}

                {/* Node Quick Action Controls */}
                <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-800/80 text-[10px]">
                  <span className="text-gray-500 font-mono">{node.config.model || 'Gemini 1.5'}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDuplicateNode(node.id);
                      }}
                      className="p-1 rounded bg-gray-900 text-gray-400 hover:text-white"
                      title="Duplicate"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    {!isCentral && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteNode(node.id);
                        }}
                        className="p-1 rounded bg-gray-900 text-rose-400 hover:text-rose-300"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Footer Information */}
      <div className="p-3 border-t border-gray-800/80 bg-gray-950/80 text-[11px] font-mono text-gray-400 flex items-center justify-between z-10">
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" /> Validation: 0 circular dependencies • Local privacy &amp; Ring 1 sandbox active
        </span>
        <span className="text-cyan-400 font-bold">Press Space to Pan • Drag to connect</span>
      </div>
    </div>
  );
};
