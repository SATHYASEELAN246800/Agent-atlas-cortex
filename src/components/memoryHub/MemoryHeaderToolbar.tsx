import React from 'react';
import {
  Brain,
  Search,
  Sparkles,
  Download,
  Upload,
  Settings,
  Database,
  Layers,
  Cpu,
  ShieldCheck,
  Network,
} from 'lucide-react';

interface MemoryHeaderToolbarProps {
  onOpenSearch: () => void;
  onAIOrganize: () => void;
  onOpenImport: () => void;
  onOpenExport: () => void;
  onOpenSettings: () => void;
  providerStatus: { geminiConnected: boolean; ollamaConnected: boolean; qwenAvailable: boolean };
}

export const MemoryHeaderToolbar: React.FC<MemoryHeaderToolbarProps> = ({
  onOpenSearch,
  onAIOrganize,
  onOpenImport,
  onOpenExport,
  onOpenSettings,
  providerStatus,
}) => {
  return (
    <div className="glass-card p-4 border-purple-500/30 bg-[#070915] space-y-3 text-left">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Left: Title & Subtitle */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 p-[1.5px] shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
            <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center font-black text-cyan-400 text-sm">
              <Brain className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg font-black text-white tracking-tight">Memory Hub</h1>
              <span className="text-gray-500">•</span>
              <span className="text-xs text-purple-300 font-bold uppercase tracking-wider">
                Long-Term Memory
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ● Memory Engine Online
              </span>
            </div>

            {/* Platform Indicators */}
            <div className="flex items-center gap-3 text-[10px] font-mono text-gray-400 mt-1 flex-wrap">
              <span className="flex items-center gap-1 text-cyan-300">
                <Database className="w-3 h-3 text-cyan-400" /> Local Storage (SQLite)
              </span>
              <span className="text-gray-700">•</span>
              <span className="flex items-center gap-1 text-purple-300">
                <Layers className="w-3 h-3 text-purple-400" /> Vector Index (ChromaDB)
              </span>
              <span className="text-gray-700">•</span>
              <span className="flex items-center gap-1 text-emerald-300">
                <Cpu className="w-3 h-3 text-emerald-400" /> Embedding Engine (bge-m3)
              </span>
              <span className="text-gray-700">•</span>
              <span className="flex items-center gap-1 text-amber-300">
                <ShieldCheck className="w-3 h-3 text-amber-400" /> AI Memory Classifier
              </span>
              <span className="text-gray-700">•</span>
              <span className="flex items-center gap-1 text-pink-300">
                <Network className="w-3 h-3 text-pink-400" /> Knowledge Graph
              </span>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Provider Badges */}
          <div className="px-3 py-1.5 rounded-xl bg-gray-950 border border-gray-800 flex items-center gap-2 text-[10px] font-mono">
            <span className="flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${providerStatus.geminiConnected ? 'bg-cyan-400 animate-pulse' : 'bg-gray-600'}`} />
              Gemini: <strong className={providerStatus.geminiConnected ? 'text-cyan-300' : 'text-gray-500'}>{providerStatus.geminiConnected ? 'Cloud' : 'Off'}</strong>
            </span>
            <span className="text-gray-700">|</span>
            <span className="flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${providerStatus.ollamaConnected ? 'bg-purple-400' : 'bg-gray-600'}`} />
              Ollama: <strong className={providerStatus.ollamaConnected ? 'text-purple-300' : 'text-gray-500'}>{providerStatus.ollamaConnected ? 'Local' : 'Off'}</strong>
            </span>
          </div>

          <button
            onClick={onOpenSearch}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 text-xs font-bold text-gray-200 hover:text-white hover:border-purple-500/40 transition-all flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" /> Search Memory
          </button>

          <button
            onClick={onAIOrganize}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" /> AI Organize
          </button>

          <button
            onClick={onOpenImport}
            className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-cyan-400 transition-colors"
            title="Import Memory"
          >
            <Upload className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenExport}
            className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-purple-400 transition-colors"
            title="Export Memory"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-amber-400 transition-colors"
            title="Memory Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
