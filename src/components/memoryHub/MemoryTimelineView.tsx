import React from 'react';
import { Clock, Brain } from 'lucide-react';
import type { MemoryItem } from '../../types/memoryHub';

interface MemoryTimelineViewProps {
  memories: MemoryItem[];
  onSelectMemory: (m: MemoryItem) => void;
}

export const MemoryTimelineView: React.FC<MemoryTimelineViewProps> = ({ memories, onSelectMemory }) => {
  return (
    <div className="glass-card p-5 border-purple-500/30 bg-[#070915] space-y-4 text-left">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3">
        <div>
          <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" /> EPISODIC &amp; ACTIVITY TIMELINE
          </h2>
          <p className="text-xs text-gray-400">
            Chronological log of memory creation, project activity, and agent run events.
          </p>
        </div>
        <span className="text-xs text-purple-300 font-mono font-bold">
          {memories.length} Events Recorded
        </span>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-purple-500 before:via-cyan-400 before:to-transparent">
        {memories.map((mem) => (
          <div
            key={mem.id}
            onClick={() => onSelectMemory(mem)}
            className="relative cursor-pointer group p-3.5 rounded-xl bg-gray-950/80 border border-gray-800 hover:border-cyan-400 hover:bg-gray-900 transition-all space-y-1.5"
          >
            {/* Timeline Bullet Node */}
            <div className="absolute -left-[23px] top-4 w-3.5 h-3.5 rounded-full bg-purple-600 border-2 border-black group-hover:bg-cyan-400 group-hover:scale-125 transition-transform" />

            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-cyan-400 font-bold">[{mem.createdAt}]</span>
              <span className="px-2 py-0.5 rounded bg-gray-900 text-purple-300 border border-gray-800">
                {mem.type}
              </span>
            </div>

            <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5 text-purple-400" /> {mem.title}
            </h4>

            <p className="text-[11px] text-gray-400 font-mono leading-relaxed line-clamp-2">{mem.content}</p>

            <div className="text-[10px] text-gray-500 font-mono pt-1">
              Source: <strong className="text-gray-300">{mem.source}</strong> ({mem.sourceType})
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
