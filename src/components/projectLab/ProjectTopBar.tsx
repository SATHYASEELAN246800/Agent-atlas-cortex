import React from 'react';
import { Play, Code, CheckCircle2, GitBranch, Cpu, Terminal, Camera } from 'lucide-react';
import type { SafeAnalysisResult } from '../../types/projectLab';
import { getProviderConfig } from '../../services/aiRouter';

interface ProjectTopBarProps {
  analysis: SafeAnalysisResult;
  onRunProject: () => void;
  onBuildProject: () => void;
  onTestProject: () => void;
  onOpenTerminal: () => void;
  onSaveSnapshot: () => void;
}

export const ProjectTopBar: React.FC<ProjectTopBarProps> = ({
  analysis,
  onRunProject,
  onBuildProject,
  onTestProject,
  onOpenTerminal,
  onSaveSnapshot,
}) => {
  const providerConfig = getProviderConfig();

  return (
    <div className="glass-card p-4 border-purple-500/30 bg-[#070915] flex flex-col md:flex-row items-center justify-between gap-4 text-left">
      {/* Left Project Metadata */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 p-[1.5px] shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
          <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center font-black text-cyan-400 text-sm">
            {analysis.repoName.substring(0, 2).toUpperCase()}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-black text-white hover:text-cyan-300 transition-colors">
              {analysis.repoName}
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              READY
            </span>
            <span className="px-2 py-0.5 rounded bg-gray-900 text-gray-300 border border-gray-800 text-[10px] font-mono flex items-center gap-1">
              <GitBranch className="w-3 h-3 text-purple-400" /> main
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-gray-400 font-mono mt-0.5">
            <span>Framework: <strong className="text-purple-300">{analysis.framework}</strong></span>
            <span className="text-gray-600">•</span>
            <span className="flex items-center gap-1">
              <Cpu className="w-3 h-3 text-cyan-400" /> Model:
              <strong className="text-cyan-300">
                {providerConfig.preferredMode === 'CLOUD_ONLY' ? '● GEMINI FALLBACK' : '● LOCAL QWEN2.5-VL'}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Right Actions Toolbar */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onRunProject}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5 fill-white" /> RUN
        </button>

        <button
          onClick={onBuildProject}
          className="px-3 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
        >
          <Code className="w-3.5 h-3.5 text-cyan-400" /> BUILD
        </button>

        <button
          onClick={onTestProject}
          className="px-3 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> TEST
        </button>

        <button
          onClick={onOpenTerminal}
          className="px-3 py-2 rounded-xl bg-gray-900 border border-gray-800 text-cyan-400 hover:text-white text-xs font-bold flex items-center gap-1.5"
        >
          <Terminal className="w-3.5 h-3.5" /> TERMINAL
        </button>

        <button
          onClick={onSaveSnapshot}
          className="px-3 py-2 rounded-xl bg-gray-900 border border-purple-500/40 text-purple-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
        >
          <Camera className="w-3.5 h-3.5" /> SNAPSHOT
        </button>
      </div>
    </div>
  );
};
