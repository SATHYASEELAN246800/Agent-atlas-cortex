import React, { useState } from 'react';
import {
  Layers,
  Plus,
  Play,
  CheckCircle2,
  Cpu,
  Bot,
  Terminal,
  Database,
  Sparkles,
  ShieldCheck,
  Zap,
  Trash2,
} from 'lucide-react';
import type { CanvasNode, CanvasConnection } from '../../types/projectLab';

export const ProjectBuilderView: React.FC = () => {
  const [nodes, setNodes] = useState<CanvasNode[]>([
    { id: 'node-1', type: 'Input', label: 'User Input Query', x: 50, y: 150, config: { prompt: 'User Question' } },
    { id: 'node-2', type: 'Planner', label: 'ReAct Planner Agent', x: 280, y: 150, config: { maxSteps: 5 } },
    { id: 'node-3', type: 'Model', label: 'Local Qwen2.5-VL 7B', x: 520, y: 70, config: { provider: 'Ollama' } },
    { id: 'node-4', type: 'RAG', label: 'Chroma Vector Search', x: 520, y: 230, config: { topK: 4 } },
    { id: 'node-5', type: 'Verifier', label: 'Security & Fact Verifier', x: 760, y: 150, config: { mode: 'Strict' } },
    { id: 'node-6', type: 'Output', label: 'Final Formatted Answer', x: 1000, y: 150, config: { format: 'Markdown' } },
  ]);

  const [connections] = useState<CanvasConnection[]>([
    { id: 'c-1', fromId: 'node-1', toId: 'node-2' },
    { id: 'c-2', fromId: 'node-2', toId: 'node-3' },
    { id: 'c-3', fromId: 'node-2', toId: 'node-4' },
    { id: 'c-4', fromId: 'node-3', toId: 'node-5' },
    { id: 'c-5', fromId: 'node-4', toId: 'node-5' },
    { id: 'c-6', fromId: 'node-5', toId: 'node-6' },
  ]);

  const [selectedNode, setSelectedNode] = useState<CanvasNode | null>(nodes[1]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const handleAddNode = (type: CanvasNode['type']) => {
    const newNode: CanvasNode = {
      id: `node-${Date.now()}`,
      type,
      label: `New ${type} Component`,
      x: 300 + Math.random() * 200,
      y: 100 + Math.random() * 150,
      config: {},
    };
    setNodes((prev) => [...prev, newNode]);
    setSelectedNode(newNode);
  };

  const handleDeleteNode = (id: string) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    if (selectedNode?.id === id) setSelectedNode(null);
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setActiveStep(0);

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step >= nodes.length) {
        clearInterval(interval);
        setIsSimulating(false);
        setActiveStep(null);
      } else {
        setActiveStep(step);
      }
    }, 600);
  };

  const getNodeIcon = (type: CanvasNode['type']) => {
    switch (type) {
      case 'Input': return Terminal;
      case 'Planner': return Bot;
      case 'Model': return Cpu;
      case 'RAG': return Database;
      case 'Verifier': return ShieldCheck;
      case 'Output': return CheckCircle2;
      default: return Sparkles;
    }
  };

  return (
    <div className="space-y-6 text-left pb-12">
      {/* Canvas Controls Header */}
      <div className="glass-card p-4 border-purple-500/30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-950 text-purple-300 border border-purple-500/30">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-black text-white">VISUAL PROJECT AGENT BUILDER</h1>
            <p className="text-[11px] text-gray-400">Drag &amp; drop components, wire agents, models, tools, and RAG pipelines visually.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => handleAddNode('Agent')}
            className="px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-xs font-bold text-gray-300 hover:text-white flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5 text-cyan-400" /> Add Agent Node
          </button>
          <button
            onClick={() => handleAddNode('Tool')}
            className="px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-xs font-bold text-gray-300 hover:text-white flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5 text-purple-400" /> Add Tool Node
          </button>

          <button
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-black text-xs shadow-md hover:scale-105 transition-transform flex items-center gap-1.5 disabled:opacity-50"
          >
            <Play className={`w-3.5 h-3.5 fill-white ${isSimulating ? 'animate-spin' : ''}`} />
            {isSimulating ? 'Simulating Workflow...' : 'Simulate Graph Execution'}
          </button>
        </div>
      </div>

      {/* Main Builder Canvas Area + Right Config Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Interactive Canvas Workspace (3 cols) */}
        <div className="lg:col-span-3 glass-card p-6 border-purple-500/20 relative min-h-[480px] bg-[#050712] overflow-hidden select-none">
          {/* Subtle Grid Lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          {/* Connection Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {connections.map((c) => {
              const fromNode = nodes.find((n) => n.id === c.fromId);
              const toNode = nodes.find((n) => n.id === c.toId);
              if (!fromNode || !toNode) return null;

              return (
                <line
                  key={c.id}
                  x1={fromNode.x + 80}
                  y1={fromNode.y + 30}
                  x2={toNode.x + 80}
                  y2={toNode.y + 30}
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeDasharray="4"
                  className="animate-pulse"
                />
              );
            })}
          </svg>

          {/* Node Elements */}
          <div className="relative z-10">
            {nodes.map((n, idx) => {
              const IconC = getNodeIcon(n.type);
              const isSelected = selectedNode?.id === n.id;
              const isActiveSim = activeStep === idx;

              return (
                <div
                  key={n.id}
                  onClick={() => setSelectedNode(n)}
                  style={{ left: `${n.x}px`, top: `${n.y}px` }}
                  className={`absolute w-44 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isActiveSim
                      ? 'bg-cyan-950 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)] scale-105'
                      : isSelected
                      ? 'bg-purple-950/90 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                      : 'bg-gray-950/90 border-gray-800 hover:border-purple-500/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 mb-1">
                    <span className="px-1.5 py-0.2 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
                      {n.type}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteNode(n.id);
                      }}
                      className="hover:text-red-400"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold text-white mt-1">
                    <IconC className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="truncate">{n.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Configuration Inspector (1 col) */}
        <div className="glass-card p-5 border-purple-500/20 space-y-4">
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-cyan-400" /> Node Configuration
          </h3>

          {selectedNode ? (
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] text-gray-400 font-mono">Node Label</label>
                <input
                  type="text"
                  value={selectedNode.label}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedNode({ ...selectedNode, label: val });
                    setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, label: val } : n)));
                  }}
                  className="w-full mt-1 px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-white font-mono text-xs outline-none focus:border-purple-500/50"
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-400 font-mono">Node Category</label>
                <div className="p-2 rounded-xl bg-gray-950 border border-gray-800 text-purple-300 font-bold font-mono">
                  {selectedNode.type}
                </div>
              </div>

              <div>
                <label className="text-[10px] text-gray-400 font-mono">Execution Parameters</label>
                <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-2 font-mono text-[11px]">
                  <div className="flex justify-between text-gray-400">
                    <span>Model Engine:</span>
                    <span className="text-cyan-400 font-bold">Ollama Qwen2.5-VL</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Timeout:</span>
                    <span className="text-white font-bold">30.0s</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Retry Limit:</span>
                    <span className="text-white font-bold">3 Attempts</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-gray-500">Select any node on the canvas to edit its properties.</p>
          )}
        </div>
      </div>
    </div>
  );
};
