import React from 'react';
import {
  Brain,
  Sparkles,
  Pin,
  Trash2,
  Terminal,
  Copy,
  Lock,
  X,
} from 'lucide-react';
import type { MemoryItem, MemoryCategory } from '../../types/memoryHub';

interface MemoryListAndDetailProps {
  memories: MemoryItem[];
  selectedMemory: MemoryItem | null;
  onSelectMemory: (m: MemoryItem | null) => void;
  onTogglePin: (id: string) => void;
  onDeleteMemory: (id: string) => void;
  onRunProceduralCmd?: (cmd: string) => void;
}

export const MemoryListAndDetail: React.FC<MemoryListAndDetailProps> = ({
  memories,
  selectedMemory,
  onSelectMemory,
  onTogglePin,
  onDeleteMemory,
  onRunProceduralCmd,
}) => {
  const getCategoryGradient = (cat: MemoryCategory) => {
    switch (cat) {
      case 'SEMANTIC':
      case 'KNOWLEDGE':
        return 'from-blue-600 to-cyan-500';
      case 'EPISODIC':
      case 'CONVERSATIONAL':
        return 'from-purple-600 to-pink-600';
      case 'PROCEDURAL':
      case 'TASK_WORKFLOW':
        return 'from-amber-600 to-orange-500';
      case 'USER_PREFERENCES':
        return 'from-emerald-500 to-cyan-500';
      case 'AGENT':
      case 'SKILL':
        return 'from-indigo-600 to-purple-600';
      case 'SYSTEM_ENV':
        return 'from-red-600 to-orange-500';
      case 'VISUAL':
        return 'from-violet-600 to-fuchsia-600';
      default:
        return 'from-cyan-600 to-blue-600';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
      {/* Left List Column (8 cols or 7 cols) */}
      <div className={`${selectedMemory ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-3`}>
        {memories.length === 0 ? (
          <div className="glass-card p-12 text-center border-purple-500/20 space-y-3">
            <Brain className="w-12 h-12 text-purple-400 mx-auto animate-pulse" />
            <h3 className="text-sm font-bold text-white uppercase font-mono">No Memories Match Filter</h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Your long-term memory engine is ready. Add a new memory or clear search filters to display memory records.
            </p>
          </div>
        ) : (
          memories.map((mem) => {
            const isSelected = selectedMemory?.id === mem.id;

            return (
              <div
                key={mem.id}
                onClick={() => onSelectMemory(mem)}
                className={`p-4 rounded-2xl cursor-pointer transition-all space-y-3 border relative group ${
                  isSelected
                    ? 'bg-purple-950/40 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                    : 'bg-gray-950/80 border-gray-800/80 hover:border-purple-500/40 hover:bg-gray-900/80'
                }`}
              >
                {/* Top Category Badge & Confidence */}
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-white font-bold bg-gradient-to-r ${getCategoryGradient(mem.type)} shadow-sm`}>
                      {mem.type}
                    </span>
                    <span className="text-gray-400">{mem.source}</span>
                    {mem.pinned && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 font-bold">
                        ★ PINNED
                      </span>
                    )}
                    {mem.redacted && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/40 font-bold flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" /> REDACTED
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-gray-400">
                    <span>Confidence: <strong className="text-emerald-400 font-bold">{(mem.confidence * 100).toFixed(0)}%</strong></span>
                    <span>•</span>
                    <span>{mem.createdAt}</span>
                  </div>
                </div>

                {/* Title & Content */}
                <div>
                  <h3 className="text-xs font-black text-white group-hover:text-cyan-300 flex items-center gap-1.5">
                    {mem.title}
                  </h3>
                  <p className="text-[11px] text-gray-300 font-mono mt-1 leading-relaxed line-clamp-2">
                    {mem.content}
                  </p>
                </div>

                {/* Tags & Actions */}
                <div className="flex items-center justify-between text-[10px] font-mono pt-2 border-t border-gray-800/60">
                  <div className="flex items-center gap-1 flex-wrap">
                    {mem.tags.map((t, idx) => (
                      <span key={idx} className="px-1.5 py-0.5 rounded bg-gray-900 text-gray-400 border border-gray-800">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(mem.id);
                      }}
                      className="p-1 rounded bg-gray-900 text-amber-400 hover:text-amber-300"
                      title="Pin Memory"
                    >
                      <Pin className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteMemory(mem.id);
                      }}
                      className="p-1 rounded bg-gray-900 text-rose-400 hover:text-rose-300"
                      title="Delete Memory"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Right Detail Inspector Panel (5 cols) */}
      {selectedMemory && (
        <div className="lg:col-span-5 glass-card p-5 border-cyan-500/30 bg-[#070915] space-y-4 font-mono text-xs sticky top-4 max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" /> MEMORY PROVENANCE INSPECTOR
            </span>
            <button onClick={() => onSelectMemory(null)} className="text-gray-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Title & Metadata */}
          <div className="space-y-2">
            <span className={`px-2.5 py-0.5 rounded-full text-white text-[9px] font-bold bg-gradient-to-r ${getCategoryGradient(selectedMemory.type)}`}>
              {selectedMemory.type}
            </span>
            <h2 className="text-sm font-black text-white">{selectedMemory.title}</h2>
            <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-[11px] text-gray-200 leading-relaxed whitespace-pre-line">
              {selectedMemory.content}
            </div>
          </div>

          {/* Procedural Steps with Terminal Execution */}
          {selectedMemory.proceduralSteps && selectedMemory.proceduralSteps.length > 0 && (
            <div className="space-y-2 border-t border-gray-800 pt-3">
              <span className="text-[10px] text-amber-400 font-bold uppercase flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5" /> REUSABLE PROCEDURAL WORKFLOW
              </span>
              <div className="space-y-2">
                {selectedMemory.proceduralSteps.map((step) => (
                  <div key={step.step} className="p-2.5 rounded-xl bg-gray-950 border border-gray-800 space-y-1">
                    <div className="text-[10px] text-gray-300 font-bold">Step {step.step}: {step.desc}</div>
                    {step.cmd && (
                      <div className="flex items-center justify-between bg-black p-2 rounded-lg text-cyan-300 text-[10px]">
                        <code>{step.cmd}</code>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => navigator.clipboard.writeText(step.cmd!)}
                            className="p-1 rounded bg-gray-900 text-gray-400 hover:text-white"
                            title="Copy"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                          {onRunProceduralCmd && (
                            <button
                              onClick={() => onRunProceduralCmd(step.cmd!)}
                              className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[9px] hover:bg-emerald-500"
                            >
                              Run Cmd
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Reasoning Summary */}
          {selectedMemory.aiReasoning && (
            <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-1 text-[11px]">
              <span className="text-purple-300 font-bold flex items-center gap-1">
                <Brain className="w-3.5 h-3.5 text-cyan-400" /> AI Classification Reasoning
              </span>
              <p className="text-gray-300">{selectedMemory.aiReasoning}</p>
            </div>
          )}

          {/* Provenance Metadata Table */}
          <div className="space-y-1 text-[10px] text-gray-400 pt-2 border-t border-gray-800">
            <div className="flex justify-between">
              <span>Memory ID:</span>
              <span className="text-white font-bold">{selectedMemory.id}</span>
            </div>
            <div className="flex justify-between">
              <span>Source Provenance:</span>
              <span className="text-cyan-300 font-bold">{selectedMemory.source} ({selectedMemory.sourceType})</span>
            </div>
            <div className="flex justify-between">
              <span>Confidence Score:</span>
              <span className="text-emerald-400 font-bold">{(selectedMemory.confidence * 100).toFixed(0)}% ({selectedMemory.confidenceLabel})</span>
            </div>
            <div className="flex justify-between">
              <span>Privacy / Redaction:</span>
              <span className={selectedMemory.redacted ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                {selectedMemory.redacted ? 'Secret Redacted' : 'Clean'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
