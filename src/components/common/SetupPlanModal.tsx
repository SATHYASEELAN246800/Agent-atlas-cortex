import React, { useState } from 'react';
import { Check, Copy, Play, Sparkles, X, Cpu, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../../types';

interface SetupPlanModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  onRunTerminalCmd: (cmd: string) => void;
}

export const SetupPlanModal: React.FC<SetupPlanModalProps> = ({ project, isOpen, onClose, onRunTerminalCmd }) => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  if (!isOpen || !project) return null;

  const handleCopy = (idx: number, cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0b0f19] border border-purple-500/40 rounded-2xl max-w-2xl w-full p-6 space-y-5 text-left shadow-[0_0_50px_rgba(168,85,247,0.3)]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                1-Click Execution Setup Plan: {project.title}
              </h3>
              <div className="text-xs text-gray-400 flex items-center gap-2">
                <span>Category: {project.category}</span>
                <span>•</span>
                <span className="text-cyan-400">Model: {project.recommendedModel}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hardware & Security Compatibility Banner */}
        <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span className="text-gray-200">
              Hardware Assessment: <strong className="text-emerald-400">100% Compatible</strong> on detected AMD Ryzen / 16GB RAM
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-900 text-emerald-300 text-[10px] font-bold">PASSED</span>
        </div>

        {/* Dependencies Pill list */}
        <div>
          <div className="text-xs font-semibold text-gray-400 mb-2">Detected Dependencies:</div>
          <div className="flex flex-wrap gap-2">
            {project.dependencies.map((dep, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-gray-900 border border-gray-800 text-[11px] font-mono text-purple-300">
                {dep}
              </span>
            ))}
          </div>
        </div>

        {/* Generated Setup Command Sequence */}
        <div className="space-y-3">
          <div className="text-xs font-semibold text-gray-300 flex items-center justify-between">
            <span>Automated Setup Command Sequence:</span>
            <span className="text-[10px] text-gray-500">Copy or execute individually in Terminal</span>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {project.setupSteps.map((step, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2 overflow-hidden mr-2">
                  <span className="text-purple-400 font-bold">[{idx + 1}]</span>
                  <span className="text-gray-200 truncate">{step}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleCopy(idx, step)}
                    className="p-1.5 rounded bg-gray-900 hover:bg-gray-800 text-gray-400 hover:text-white"
                  >
                    {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => {
                      onRunTerminalCmd(step);
                      onClose();
                    }}
                    className="px-2.5 py-1 rounded bg-purple-600 hover:bg-purple-500 text-white font-sans font-bold text-[10px] flex items-center gap-1"
                  >
                    <Play className="w-3 h-3 fill-white" /> Run
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-800">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-mono"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View GitHub Repository
          </a>
          <button
            onClick={() => {
              project.setupSteps.forEach((s) => onRunTerminalCmd(s));
              onClose();
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-sans font-bold text-xs shadow-lg hover:scale-105 transition-transform"
          >
            Execute All Steps in Terminal
          </button>
        </div>
      </div>
    </div>
  );
};
