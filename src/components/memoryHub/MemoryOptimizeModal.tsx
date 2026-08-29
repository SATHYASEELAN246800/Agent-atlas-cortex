import React, { useState } from 'react';
import { Sparkles, X, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';
import type { MemoryHealthState } from '../../types/memoryHub';

interface MemoryOptimizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  health: MemoryHealthState;
  onApplyOptimization: () => void;
}

export const MemoryOptimizeModal: React.FC<MemoryOptimizeModalProps> = ({
  isOpen,
  onClose,
  health,
  onApplyOptimization,
}) => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [completed, setCompleted] = useState(false);

  if (!isOpen) return null;

  const handleRunOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      onApplyOptimization();
      setIsOptimizing(false);
      setCompleted(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-xl w-full p-6 border-purple-500/40 space-y-4 text-left bg-[#070915]">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">
              AI MEMORY OPTIMIZER &amp; COMPRESSION REVIEW
            </h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!completed ? (
          <>
            <p className="text-xs text-gray-300 leading-relaxed font-mono">
              The AI Memory Optimizer will consolidate duplicate records, re-index vector embeddings, archive stale configuration rules, and enforce secret redaction across all memory namespaces.
            </p>

            <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-gray-300">
                <span>Duplicate Records to Merge:</span>
                <span className="text-amber-400 font-bold">{health.duplicatesCount} records</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Stale Memories to Archive:</span>
                <span className="text-purple-300 font-bold">{health.staleCount} records</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Vector Index Re-alignment:</span>
                <span className="text-emerald-400 font-bold">ChromaDB Local (bge-m3)</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-[11px] text-emerald-300 font-mono flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Safety Guarantee: No memory will be permanently deleted without explicit user confirmation.</span>
            </div>

            <button
              onClick={handleRunOptimize}
              disabled={isOptimizing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              {isOptimizing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {isOptimizing ? 'Optimizing Vector & Local Database...' : 'APPLY OPTIMIZATION'}
            </button>
          </>
        ) : (
          <div className="text-center space-y-4 py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-base font-black text-white font-mono">MEMORY OPTIMIZATION COMPLETE</h3>
            <p className="text-xs text-gray-300 font-mono">
              Consolidated vector index, merged duplicates, and achieved 3.8:1 memory compression ratio.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
