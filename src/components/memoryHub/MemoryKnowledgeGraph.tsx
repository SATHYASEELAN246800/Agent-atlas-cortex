import React from 'react';
import { Network, Layers } from 'lucide-react';
import type { MemoryItem } from '../../types/memoryHub';

interface MemoryKnowledgeGraphProps {
  memories: MemoryItem[];
  onSelectMemory: (m: MemoryItem) => void;
}

export const MemoryKnowledgeGraph: React.FC<MemoryKnowledgeGraphProps> = ({ memories, onSelectMemory }) => {
  const allEntities = Array.from(
    new Set(memories.flatMap((m) => m.entities.map((e) => `${e.name} (${e.category})`)))
  );

  return (
    <div className="glass-card p-5 border-purple-500/30 bg-[#04060e] space-y-4 text-left min-h-[500px] flex flex-col justify-between relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />

      <div className="flex items-center justify-between z-10 border-b border-gray-800 pb-3">
        <div>
          <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Network className="w-4 h-4 text-pink-400" /> INTERACTIVE KNOWLEDGE GRAPH
          </h2>
          <p className="text-xs text-gray-400">
            Visualizing semantic links between Memories, Projects, Agents, Tools, Models, and Skills.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-500/30 font-bold">
            {allEntities.length} Entities • {memories.length} Nodes
          </span>
        </div>
      </div>

      <div className="relative flex-1 p-8 flex items-center justify-center min-h-[380px] z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-4xl">
          {memories.slice(0, 8).map((mem) => (
            <div
              key={mem.id}
              onClick={() => onSelectMemory(mem)}
              className="p-3.5 rounded-2xl bg-gray-950/90 border border-purple-500/30 hover:border-cyan-400 hover:scale-105 transition-all cursor-pointer space-y-2 group shadow-lg"
            >
              <div className="flex items-center justify-between text-[9px] font-mono">
                <span className="px-2 py-0.5 rounded bg-purple-900/60 text-purple-300 font-bold">
                  {mem.type}
                </span>
                <span className="text-cyan-400 font-bold">{(mem.confidence * 100).toFixed(0)}%</span>
              </div>

              <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 line-clamp-1">{mem.title}</h4>
              <p className="text-[10px] text-gray-400 font-mono line-clamp-2">{mem.content}</p>

              <div className="flex items-center gap-1 pt-1 border-t border-gray-800 text-[9px] font-mono text-gray-500">
                <Layers className="w-3 h-3 text-purple-400" />
                <span>{mem.entities.length} Connected Entities</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-gray-800 flex items-center gap-2 overflow-x-auto text-[10px] font-mono scrollbar-none z-10">
        <span className="text-gray-500 font-bold uppercase shrink-0">Connected Entities:</span>
        {allEntities.map((ent, idx) => (
          <span
            key={idx}
            className="px-2 py-0.5 rounded-lg bg-gray-900 text-cyan-300 border border-gray-800 whitespace-nowrap hover:border-cyan-400 cursor-pointer"
          >
            {ent}
          </span>
        ))}
      </div>
    </div>
  );
};
