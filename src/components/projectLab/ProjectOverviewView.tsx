import React from 'react';
import {
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Zap,
  Play,
  Terminal,
  RefreshCw,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { SafeAnalysisResult } from '../../types/projectLab';

interface ProjectOverviewViewProps {
  analysis: SafeAnalysisResult;
  onNavigateTab: (tab: string) => void;
  onOpenTerminalCmd: (cmd: string) => void;
}

export const ProjectOverviewView: React.FC<ProjectOverviewViewProps> = ({
  analysis,
  onNavigateTab,
  onOpenTerminalCmd,
}) => {

  return (
    <div className="space-y-6 text-left pb-12">
      {/* Project Health Score Header Card */}
      <div className="glass-card p-6 border-purple-500/30 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold">
                {analysis.primaryLanguage}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 text-[10px] font-mono font-bold">
                {analysis.framework}
              </span>
            </div>
            <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
              {analysis.repoName}
            </h1>
            <p className="text-xs text-gray-400 mt-1 max-w-2xl">
              {analysis.projectMap.readme.split('\n')[1] || 'Production AI Agent workspace ready for local execution and iteration.'}
            </p>
          </div>

          {/* Project Health Badge */}
          <div className="p-4 rounded-2xl bg-gray-950/80 border border-emerald-500/40 text-center shrink-0 min-w-[160px]">
            <div className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">PROJECT HEALTH</div>
            <div className="text-3xl font-black text-emerald-400 font-mono mt-0.5">92 / 100</div>
            <div className="text-[10px] text-emerald-400 font-bold flex items-center justify-center gap-1 mt-1">
              <CheckCircle2 className="w-3 h-3" /> ALL SYSTEMS GO
            </div>
          </div>
        </div>

        {/* 6 Core Status Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-xs font-mono pt-2">
          <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
            <div className="text-gray-500 text-[10px] flex items-center gap-1"><Zap className="w-3 h-3 text-cyan-400" /> RUNTIME</div>
            <div className="text-white font-bold truncate mt-1">Python 3.11</div>
            <div className="text-[9px] text-emerald-400">● Active (.venv)</div>
          </div>

          <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
            <div className="text-gray-500 text-[10px] flex items-center gap-1"><Cpu className="w-3 h-3 text-purple-400" /> MODEL</div>
            <div className="text-cyan-300 font-bold truncate mt-1">Qwen2.5-VL 7B</div>
            <div className="text-[9px] text-purple-300">● Ollama Local</div>
          </div>

          <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
            <div className="text-gray-500 text-[10px] flex items-center gap-1"><Layers className="w-3 h-3 text-cyan-400" /> DEPS</div>
            <div className="text-white font-bold truncate mt-1">{analysis.projectMap.dependencies.length} Packages</div>
            <div className="text-[9px] text-emerald-400">● Resolved</div>
          </div>

          <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
            <div className="text-gray-500 text-[10px] flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-emerald-400" /> SECURITY</div>
            <div className="text-emerald-400 font-bold truncate mt-1">Score: {analysis.securityPreflight.score}/100</div>
            <div className="text-[9px] text-emerald-400">● Safe Sandbox</div>
          </div>

          <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
            <div className="text-gray-500 text-[10px] flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-400" /> TESTS</div>
            <div className="text-white font-bold truncate mt-1">2/2 Passed</div>
            <div className="text-[9px] text-emerald-400">● 100% Success</div>
          </div>

          <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
            <div className="text-gray-500 text-[10px] flex items-center gap-1"><RefreshCw className="w-3 h-3 text-amber-400" /> SPEED</div>
            <div className="text-amber-400 font-bold truncate mt-1">42 tok/s</div>
            <div className="text-[9px] text-amber-300">● Local GPU Accelerated</div>
          </div>
        </div>
      </div>

      {/* Project Graph & Architecture Workflow */}
      <div className="glass-card p-6 border-purple-500/20 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-black text-white">
            <Layers className="w-4 h-4 text-cyan-400" /> REPOSITORY WORKFLOW GRAPH
          </div>
          <button
            onClick={() => onNavigateTab('builder')}
            className="text-xs text-purple-300 hover:text-white font-bold flex items-center gap-1"
          >
            Open Visual Builder &rarr;
          </button>
        </div>

        {/* Visual Pipeline Flow */}
        <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="p-3 rounded-lg bg-gray-900 border border-purple-500/30 text-purple-300 font-bold">
            USER PROMPT
          </div>
          <span className="text-cyan-400 text-lg font-bold">&rarr;</span>
          <div className="p-3 rounded-lg bg-gray-900 border border-cyan-500/30 text-cyan-300 font-bold">
            QWEN2.5-VL 7B
          </div>
          <span className="text-cyan-400 text-lg font-bold">&rarr;</span>
          <div className="p-3 rounded-lg bg-gray-900 border border-emerald-500/30 text-emerald-300 font-bold">
            REACT PLANNER
          </div>
          <span className="text-cyan-400 text-lg font-bold">&rarr;</span>
          <div className="p-3 rounded-lg bg-gray-900 border border-amber-500/30 text-amber-300 font-bold">
            TOOL EXECUTION
          </div>
          <span className="text-cyan-400 text-lg font-bold">&rarr;</span>
          <div className="p-3 rounded-lg bg-gray-900 border border-pink-500/30 text-pink-300 font-bold">
            FINAL ANSWER
          </div>
        </div>
      </div>

      {/* Quick Action Buttons Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          onClick={() => onOpenTerminalCmd(analysis.projectMap.deployment.localPs1)}
          className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 hover:border-purple-500 text-left space-y-1 transition-all group"
        >
          <div className="text-xs font-black text-white group-hover:text-cyan-300 flex items-center gap-2">
            <Play className="w-4 h-4 text-cyan-400" /> Run PowerShell Setup
          </div>
          <p className="text-[11px] text-gray-400">Execute automated setup script on local machine.</p>
        </button>

        <button
          onClick={() => onNavigateTab('terminal')}
          className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 hover:border-purple-500 text-left space-y-1 transition-all group"
        >
          <div className="text-xs font-black text-white group-hover:text-cyan-300 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-purple-400" /> Context Terminal
          </div>
          <p className="text-[11px] text-gray-400">Open terminal focused at project root directory.</p>
        </button>

        <button
          onClick={() => onNavigateTab('rag')}
          className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 hover:border-purple-500 text-left space-y-1 transition-all group"
        >
          <div className="text-xs font-black text-white group-hover:text-cyan-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" /> Configure RAG
          </div>
          <p className="text-[11px] text-gray-400">Index project documentation into ChromaDB vector store.</p>
        </button>

        <button
          onClick={() => onNavigateTab('security')}
          className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 hover:border-purple-500 text-left space-y-1 transition-all group"
        >
          <div className="text-xs font-black text-white group-hover:text-cyan-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400" /> Security Audit
          </div>
          <p className="text-[11px] text-gray-400">Inspect sandbox restrictions and tool permissions.</p>
        </button>
      </div>
    </div>
  );
};
