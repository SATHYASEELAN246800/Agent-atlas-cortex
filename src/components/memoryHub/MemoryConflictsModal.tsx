import React from 'react';
import { AlertTriangle, X, CheckCircle2 } from 'lucide-react';
import type { MemoryItem } from '../../types/memoryHub';

interface MemoryConflictsModalProps {
  isOpen: boolean;
  onClose: () => void;
  memories: MemoryItem[];
  onResolveConflict: (keepId: string, removeId: string) => void;
}

export const MemoryConflictsModal: React.FC<MemoryConflictsModalProps> = ({
  isOpen,
  onClose,
  onResolveConflict,
  memories,
}) => {
  if (!isOpen) return null;

  const memA = memories[0];
  const memB = memories[1];

  if (!memA || !memB) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <div className="glass-card max-w-md w-full p-6 border-emerald-500/30 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
          <h3 className="text-sm font-bold text-white font-mono">0 MEMORY CONFLICTS DETECTED</h3>
          <p className="text-xs text-gray-400">All long-term memories pass consistency validation.</p>
          <button onClick={onClose} className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-2xl w-full p-6 border-rose-500/30 space-y-4 text-left bg-[#070915]">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">
              POTENTIAL MEMORY CONFLICT RESOLUTION
            </h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-gray-400">
          The AI memory engine detected contradictory facts between the following memories. Choose which statement to retain:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          {/* Memory A */}
          <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-cyan-400 font-bold">MEMORY RECORD A</span>
              <span className="text-gray-500 text-[10px]">{memA.createdAt}</span>
            </div>
            <h4 className="font-bold text-white text-xs">{memA.title}</h4>
            <p className="text-[11px] text-gray-300 leading-relaxed">{memA.content}</p>
            <button
              onClick={() => {
                onResolveConflict(memA.id, memB.id);
                onClose();
              }}
              className="w-full py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs"
            >
              Keep Memory A
            </button>
          </div>

          {/* Memory B */}
          <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-purple-400 font-bold">MEMORY RECORD B</span>
              <span className="text-gray-500 text-[10px]">{memB.createdAt}</span>
            </div>
            <h4 className="font-bold text-white text-xs">{memB.title}</h4>
            <p className="text-[11px] text-gray-300 leading-relaxed">{memB.content}</p>
            <button
              onClick={() => {
                onResolveConflict(memB.id, memA.id);
                onClose();
              }}
              className="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs"
            >
              Keep Memory B
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
