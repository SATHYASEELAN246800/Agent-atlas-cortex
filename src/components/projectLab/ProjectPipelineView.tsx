import React, { useState } from 'react';
import {
  Terminal,
  CheckCircle2,
  Play,
  Copy,
  Sparkles,
  Wrench,
  XCircle,
} from 'lucide-react';
import type { PipelineStage, SafeAnalysisResult } from '../../types/projectLab';
import { generateInstallationPipeline, generatePowerShellScript } from '../../services/projectAnalyzer';

interface ProjectPipelineViewProps {
  analysis: SafeAnalysisResult;
  onRunTerminalCmd: (cmd: string) => void;
}

export const ProjectPipelineView: React.FC<ProjectPipelineViewProps> = ({ analysis, onRunTerminalCmd }) => {
  const [stages] = useState<PipelineStage[]>(generateInstallationPipeline());
  const scripts = generatePowerShellScript(analysis);
  const [activeTab, setActiveTab] = useState<'Pipeline' | 'Terminal' | 'PowerShell' | 'Copilot'>('Pipeline');
  const [copiedScript, setCopiedScript] = useState<string | null>(null);

  // Simulated AI Terminal Error & Fix
  const [simulatedError, setSimulatedError] = useState<string | null>(
    'ModuleNotFoundError: No module named "langchain_community"'
  );
  const [isFixing, setIsFixing] = useState(false);

  const handleCopyScript = (text: string, name: string) => {
    navigator.clipboard.writeText(text);
    setCopiedScript(name);
    setTimeout(() => setCopiedScript(null), 2000);
  };

  const handleApplyFix = () => {
    setIsFixing(true);
    setTimeout(() => {
      onRunTerminalCmd('pip install langchain-community langchain-core');
      setIsFixing(false);
      setSimulatedError(null);
    }, 800);
  };

  return (
    <div className="space-y-6 text-left pb-12">
      {/* Tab Header Selector */}
      <div className="glass-card p-4 border-purple-500/30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-950 text-purple-300 border border-purple-500/30">
            <Terminal className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-base font-black text-white">PROJECT INSTALLATION PIPELINE &amp; TERMINAL</h1>
            <p className="text-[11px] text-gray-400">13-stage reproducible setup tracker, transparent command generation, and AI Copilot error solver.</p>
          </div>
        </div>

        <div className="flex gap-2">
          {['Pipeline', 'Terminal', 'PowerShell', 'Copilot'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md'
                  : 'bg-gray-950 text-gray-400 border border-gray-800 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* View Content */}
      {activeTab === 'Pipeline' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
              13-Stage Project Setup Pipeline
            </h3>
            <span className="text-xs font-mono text-emerald-400 font-bold">13 / 13 COMPLETED</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {stages.map((st) => (
              <div key={st.step} className="p-3 rounded-xl bg-gray-950/80 border border-gray-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-purple-950 text-purple-300 border border-purple-500/30 flex items-center justify-center font-mono font-bold text-[10px]">
                    {st.step}
                  </span>
                  <div>
                    <div className="font-bold text-white flex items-center gap-1.5">
                      {st.title} <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <div className="text-[10px] text-gray-400 font-mono truncate max-w-xs">{st.details}</div>
                  </div>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">{st.durationMs}ms</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'PowerShell' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-cyan-400" /> Generated Windows PowerShell Setup Script (setup.ps1)
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => handleCopyScript(scripts.setupPs1, 'setup')}
                className="px-3 py-1 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1 text-[11px]"
              >
                <Copy className="w-3 h-3" /> {copiedScript === 'setup' ? 'Copied!' : 'Copy Script'}
              </button>
              <button
                onClick={() => onRunTerminalCmd(scripts.setupPs1)}
                className="px-3 py-1 rounded-lg bg-purple-950 border border-purple-500/40 text-purple-300 hover:text-white flex items-center gap-1 text-[11px] font-bold"
              >
                <Play className="w-3 h-3 text-cyan-400" /> Run in Terminal
              </button>
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 leading-relaxed overflow-x-auto text-[11px]">
            {scripts.setupPs1}
          </pre>
        </div>
      )}

      {activeTab === 'Copilot' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" /> AI Terminal Assistant &amp; Stack Trace Fixer
            </h3>
          </div>

          {simulatedError ? (
            <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/40 space-y-3 text-xs font-mono">
              <div className="flex items-center gap-2 text-red-400 font-bold">
                <XCircle className="w-4 h-4" /> RECENT TERMINAL TRACEBACK DETECTED
              </div>
              <div className="p-3 rounded bg-black text-red-300 text-[11px]">{simulatedError}</div>

              <div className="p-3 rounded bg-purple-950/40 border border-purple-500/30 text-purple-200 text-[11px] space-y-2">
                <div className="font-bold text-white flex items-center gap-1">
                  <Wrench className="w-3.5 h-3.5 text-cyan-400" /> Proposed Fix:
                </div>
                <p>Missing dependency <code className="text-cyan-300 font-bold">langchain-community</code> in current virtual environment.</p>
                <div className="p-2 rounded bg-black text-cyan-400 font-bold">
                  pip install langchain-community langchain-core
                </div>
                <button
                  onClick={handleApplyFix}
                  disabled={isFixing}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-md hover:scale-105 transition-transform flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" /> {isFixing ? 'Applying Fix...' : 'APPLY FIX NOW'}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-gray-950 border border-gray-800 text-center text-xs text-gray-400 font-mono">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              All terminal commands executed cleanly with 0 active error tracebacks.
            </div>
          )}
        </div>
      )}

      {activeTab === 'Terminal' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-cyan-400" /> Integrated PowerShell Terminal Context
            </h3>
            <span className="text-[11px] font-mono text-gray-400">C:\Projects\{analysis.repoName}</span>
          </div>

          <div className="p-4 rounded-xl bg-black border border-gray-800 font-mono text-xs text-green-400 space-y-2 min-h-[220px]">
            <div>PS C:\Projects\{analysis.repoName}&gt; .\.venv\Scripts\Activate.ps1</div>
            <div className="text-cyan-300">(.venv) PS C:\Projects\{analysis.repoName}&gt; python {analysis.entryPoints[0]}</div>
            <div className="text-white">[ATLAS ENGINE] Initialized Local Qwen2.5-VL 7B Model...</div>
            <div className="text-emerald-400">[SUCCESS] HTTP Server running on http://localhost:8080 (Press Ctrl+C to stop)</div>
          </div>
        </div>
      )}
    </div>
  );
};
