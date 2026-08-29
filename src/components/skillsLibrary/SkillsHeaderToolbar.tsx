import React from 'react';
import {
  Plus,
  GitBranch,
  Plug,
  Layers,
  Cpu,
  Eye,
  CheckCircle2,
  Sparkles,
  WifiOff,
} from 'lucide-react';

interface SkillsHeaderToolbarProps {
  totalSkillsCount: number;
  activeSkillsCount: number;
  pluginsCount: number;
  isOfflineMode: boolean;
  onToggleOfflineMode: () => void;
  onCreateSkill: () => void;
  onImportGithub: () => void;
  onConnectPlugin: () => void;
  onOpenMCPRegistry: () => void;
  onGenerateAISkill: () => void;
}

export const SkillsHeaderToolbar: React.FC<SkillsHeaderToolbarProps> = ({
  totalSkillsCount,
  activeSkillsCount,
  pluginsCount,
  isOfflineMode,
  onToggleOfflineMode,
  onCreateSkill,
  onImportGithub,
  onConnectPlugin,
  onOpenMCPRegistry,
  onGenerateAISkill,
}) => {
  return (
    <div className="glass-card p-4 border-purple-500/30 bg-[#070914] space-y-3 text-left">
      {/* Top Bar Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2 font-mono">
              <Layers className="w-5 h-5 text-cyan-400" /> SKILLS LIBRARY &amp; PLUGIN MARKETPLACE
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 text-[10px] font-mono font-bold">
              v3.8 LOCAL OPERATING SYSTEM
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            Extend your autonomous agents with reusable capabilities, local tools, integrations, and high-performance workflows.
          </p>
        </div>

        {/* Header CTA Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <button
            onClick={onGenerateAISkill}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white font-extrabold flex items-center gap-1.5 shadow-lg shadow-purple-500/20 transition-all hover:scale-105"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" /> AI Skill Generator
          </button>

          <button
            onClick={onCreateSkill}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 hover:border-purple-500/40 text-gray-200 hover:text-white font-bold flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4 text-purple-400" /> Create Skill
          </button>

          <button
            onClick={onImportGithub}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 hover:border-cyan-500/40 text-gray-200 hover:text-white font-bold flex items-center gap-1.5 transition-all"
          >
            <GitBranch className="w-4 h-4 text-cyan-400" /> GitHub Import
          </button>

          <button
            onClick={onConnectPlugin}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 hover:border-pink-500/40 text-gray-200 hover:text-white font-bold flex items-center gap-1.5 transition-all"
          >
            <Plug className="w-4 h-4 text-pink-400" /> Connect Plugin
          </button>

          <button
            onClick={onOpenMCPRegistry}
            className="px-3.5 py-2 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-300 hover:text-white font-bold flex items-center gap-1.5 transition-all"
          >
            <Layers className="w-4 h-4 text-cyan-400" /> MCP Registry
          </button>
        </div>
      </div>

      {/* AI Capability Strip */}
      <div className="pt-2 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-950 border border-gray-800">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gray-400">Gemini:</span>
            <strong className="text-emerald-300">Connected (Primary)</strong>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-950 border border-gray-800">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-gray-400">Ollama:</span>
            <strong className="text-cyan-300">Local (qwen2.5:7b)</strong>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-950 border border-gray-800">
            <Eye className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-gray-400">Vision:</span>
            <strong className="text-purple-300">Qwen2.5-VL 7B</strong>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-950 border border-gray-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
            <span className="text-gray-400">MCP Bridge:</span>
            <strong className="text-pink-300">3 Servers Connected</strong>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-gray-400">
            Skills: <strong className="text-white">{totalSkillsCount}</strong> | Active:{' '}
            <strong className="text-emerald-400">{activeSkillsCount}</strong> | Plugins:{' '}
            <strong className="text-cyan-400">{pluginsCount}</strong>
          </div>

          <button
            onClick={onToggleOfflineMode}
            className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
              isOfflineMode
                ? 'bg-amber-950 text-amber-300 border border-amber-500/50'
                : 'bg-gray-950 text-gray-400 border border-gray-800 hover:text-white'
            }`}
          >
            <WifiOff className="w-3.5 h-3.5" />
            {isOfflineMode ? 'OFFLINE MODE (Strict Local)' : 'ONLINE MODE'}
          </button>
        </div>
      </div>
    </div>
  );
};
