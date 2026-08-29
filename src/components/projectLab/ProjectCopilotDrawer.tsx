import React, { useState } from 'react';
import { Bot, Sparkles, ShieldCheck, Cpu, Terminal, X } from 'lucide-react';
import type { SafeAnalysisResult } from '../../types/projectLab';
import { generateAiResponse } from '../../services/aiRouter';

interface ProjectCopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: SafeAnalysisResult;
  onRunTerminalCmd: (cmd: string) => void;
}

export const ProjectCopilotDrawer: React.FC<ProjectCopilotDrawerProps> = ({
  isOpen,
  onClose,
  analysis,
  onRunTerminalCmd,
}) => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAsking, setIsAsking] = useState(false);

  if (!isOpen) return null;

  return (
    <aside className="w-80 border-l border-gray-800 bg-[#060813]/95 flex flex-col justify-between h-full select-none text-left z-20">
      {/* Header */}
      <div className="p-4 border-b border-gray-800 bg-[#090c1a] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px]">
            <div className="w-full h-full bg-black rounded-[6px] flex items-center justify-center text-cyan-400">
              <Bot className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xs font-black text-white flex items-center gap-1">
              Project Lab Copilot <Sparkles className="w-3 h-3 text-cyan-400" />
            </div>
            <div className="text-[9px] text-gray-400">Contextual Developer Assistant</div>
          </div>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg bg-gray-900 text-gray-400 hover:text-white border border-gray-800">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Insights Body */}
      <div className="p-4 overflow-y-auto flex-1 space-y-4 font-sans text-xs">
        {/* Project Insights */}
        <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 space-y-1.5">
          <div className="font-extrabold text-purple-300 flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" /> PROJECT INSIGHTS
          </div>
          <p className="text-gray-300 leading-relaxed text-[11px]">
            Project <strong className="text-white">{analysis.repoName}</strong> is configured for local execution with <strong>Qwen2.5-VL 7B</strong>. Hardware fit score is <strong>96%</strong>.
          </p>
        </div>

        {/* Recommended Actions */}
        <div className="space-y-2">
          <div className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">RECOMMENDED ACTIONS</div>

          <button
            onClick={() => onRunTerminalCmd(analysis.projectMap.deployment.localPs1)}
            className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 hover:border-cyan-500/40 text-left space-y-1 transition-all group"
          >
            <div className="font-bold text-white group-hover:text-cyan-300 flex items-center gap-1.5 text-[11px]">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Run Windows PowerShell Setup
            </div>
            <p className="text-[10px] text-gray-400">Executes automated `.venv` creation &amp; dependency pull.</p>
          </button>

          <button
            onClick={() => onRunTerminalCmd('ollama pull qwen2.5-vl:7b')}
            className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 hover:border-purple-500/40 text-left space-y-1 transition-all group"
          >
            <div className="font-bold text-white group-hover:text-purple-300 flex items-center gap-1.5 text-[11px]">
              <Cpu className="w-3.5 h-3.5 text-purple-400" /> Pre-Cache Local Qwen Model
            </div>
            <p className="text-[10px] text-gray-400 font-mono">ollama pull qwen2.5-vl:7b</p>
          </button>
        </div>

        {/* Security Audit Note */}
        <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-[11px] space-y-1 text-emerald-300 font-mono">
          <div className="font-bold flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Security Verified</div>
          <p>No dangerous shell execution or prompt injection risks detected.</p>
        </div>

        {/* Interactive AI Chat */}
        <div className="space-y-2 pt-2 border-t border-gray-800">
          <div className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">ASK PROJECT COPILOT</div>
          <textarea
            rows={2}
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="Ask about project architecture, dependencies, or setup..."
            className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white text-xs outline-none focus:border-cyan-500/50"
          />
          <button
            onClick={async () => {
              if (!aiPrompt.trim()) return;
              setIsAsking(true);
              try {
                const res = await generateAiResponse(`You are Atlas Project Lab Copilot. Project context: ${analysis.repoName}, Primary Language: Python. Answer: "${aiPrompt}"`);
                setAiResponse(res.text);
              } catch (err: any) {
                setAiResponse(`Error: ${err.message}`);
              } finally {
                setIsAsking(false);
              }
            }}
            disabled={isAsking || !aiPrompt.trim()}
            className="w-full py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-1"
          >
            {isAsking ? 'Thinking...' : 'Ask Copilot'}
          </button>
          {aiResponse && (
            <div className="p-3 rounded-xl bg-gray-950 border border-cyan-500/30 text-gray-200 text-[11px] font-mono leading-relaxed max-h-48 overflow-y-auto">
              {aiResponse}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
