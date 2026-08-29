import React from 'react';
import {
  Play,
  Sparkles,
  Layers,
  Save,
  Download,
  UploadCloud,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Code2,
} from 'lucide-react';
import type { AgentConfig, ModelRoutingMode } from '../../types/agentBuilder';

interface BuilderHeaderToolbarProps {
  config: AgentConfig;
  onChangeConfig: (updated: Partial<AgentConfig>) => void;
  editorMode: 'NO-CODE' | 'LOW-CODE';
  onChangeEditorMode: (mode: 'NO-CODE' | 'LOW-CODE') => void;
  isRunning: boolean;
  onToggleRun: () => void;
  onOpenCopilot: () => void;
  onOpenTemplates: () => void;
  onExport: () => void;
  onDeploy: () => void;
  onSave: () => void;
  saveSuccess: boolean;
  providerStatus: { geminiConnected: boolean; ollamaConnected: boolean; qwenAvailable: boolean };
}

export const BuilderHeaderToolbar: React.FC<BuilderHeaderToolbarProps> = ({
  config,
  onChangeConfig,
  editorMode,
  onChangeEditorMode,
  isRunning,
  onToggleRun,
  onOpenCopilot,
  onOpenTemplates,
  onExport,
  onDeploy,
  onSave,
  saveSuccess,
  providerStatus,
}) => {
  return (
    <div className="glass-card p-4 border-purple-500/30 bg-[#070915] space-y-3 text-left">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Left: Agent Title & Status Badges */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 p-[1.5px] shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
            <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center font-black text-cyan-400 text-sm">
              AB
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="text"
                value={config.name}
                onChange={(e) => onChangeConfig({ name: e.target.value })}
                className="bg-transparent text-base font-black text-white outline-none border-b border-transparent hover:border-purple-500/50 focus:border-cyan-400 font-sans transition-colors"
              />
              <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {isRunning ? 'EXECUTING' : 'READY'}
              </span>
              <span className="px-2 py-0.5 rounded bg-gray-900 text-purple-300 border border-gray-800 text-[10px] font-mono font-bold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-purple-400" /> {config.privilegeRing}
              </span>
            </div>

            {/* Provider Status Indicators */}
            <div className="flex items-center gap-3 text-[11px] font-mono text-gray-400 mt-1">
              <span className="flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${providerStatus.geminiConnected ? 'bg-cyan-400 animate-pulse' : 'bg-gray-600'}`} />
                Gemini: <strong className={providerStatus.geminiConnected ? 'text-cyan-300' : 'text-gray-500'}>{providerStatus.geminiConnected ? 'Connected' : 'Offline'}</strong>
              </span>
              <span className="text-gray-700">•</span>
              <span className="flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${providerStatus.ollamaConnected ? 'bg-purple-400' : 'bg-gray-600'}`} />
                Ollama: <strong className={providerStatus.ollamaConnected ? 'text-purple-300' : 'text-gray-500'}>{providerStatus.ollamaConnected ? 'Local' : 'Offline'}</strong>
              </span>
              <span className="text-gray-700">•</span>
              <span className="flex items-center gap-1">
                <Cpu className="w-3 h-3 text-emerald-400" /> Qwen2.5-VL: <strong className="text-emerald-300">7B Available</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Center: Model Selector & Routing Mode */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <div className="flex flex-col">
            <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">PRIMARY ENGINE</span>
            <select
              value={config.primaryModel}
              onChange={(e) => onChangeConfig({ primaryModel: e.target.value })}
              className="px-3 py-1.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 font-bold outline-none focus:border-cyan-500/50"
            >
              <option value="Gemini 1.5 Flash">Gemini 1.5 Flash (Cloud)</option>
              <option value="Qwen2.5-VL 7B Q4_K_M">Qwen2.5-VL 7B (Local Vision)</option>
              <option value="Llama 3.1 8B Instruct">Llama 3.1 8B (Local)</option>
            </select>
          </div>

          <div className="flex flex-col">
            <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">MODEL ROUTER</span>
            <select
              value={config.routingMode}
              onChange={(e) => onChangeConfig({ routingMode: e.target.value as ModelRoutingMode })}
              className="px-3 py-1.5 rounded-xl bg-gray-950 border border-gray-800 text-purple-300 font-bold outline-none focus:border-purple-500/50"
            >
              <option value="Gemini first">Gemini first</option>
              <option value="Local first">Local first</option>
              <option value="Lowest latency">Lowest latency</option>
              <option value="Lowest cost">Lowest cost</option>
              <option value="Privacy first">Privacy first</option>
              <option value="Automatic">Automatic</option>
            </select>
          </div>
        </div>

        {/* Right Actions & Mode Switcher */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Mode Switcher */}
          <div className="p-1 rounded-xl bg-gray-950 border border-gray-800 flex items-center gap-1 text-[11px] font-bold">
            <button
              onClick={() => onChangeEditorMode('NO-CODE')}
              className={`px-3 py-1 rounded-lg transition-all ${
                editorMode === 'NO-CODE' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              NO-CODE
            </button>
            <button
              onClick={() => onChangeEditorMode('LOW-CODE')}
              className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1 ${
                editorMode === 'LOW-CODE' ? 'bg-cyan-600 text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3 h-3" /> LOW-CODE
            </button>
          </div>

          <button
            onClick={onOpenTemplates}
            className="px-3 py-2 rounded-xl bg-gray-900 border border-gray-800 text-xs font-bold text-gray-300 hover:text-white hover:border-purple-500/40 transition-all flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-purple-400" /> Presets
          </button>

          <button
            onClick={onOpenCopilot}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" /> ✦ BUILD WITH AI
          </button>

          <button
            onClick={onToggleRun}
            className={`px-4 py-2 rounded-xl text-white font-black text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5 ${
              isRunning ? 'bg-amber-600 animate-pulse' : 'bg-gradient-to-r from-emerald-600 to-cyan-500'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-white" /> {isRunning ? 'STOP' : 'RUN'}
          </button>

          <button
            onClick={onExport}
            className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-cyan-400 transition-colors"
            title="Export Code / Framework Adapter"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={onDeploy}
            className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-purple-400 transition-colors"
            title="Deploy Local Endpoint"
          >
            <UploadCloud className="w-4 h-4" />
          </button>

          <button
            onClick={onSave}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5"
          >
            {saveSuccess ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            {saveSuccess ? 'Saved!' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};
