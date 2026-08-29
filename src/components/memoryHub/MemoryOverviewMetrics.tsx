import React from 'react';
import {
  Brain,
  Layers,
  Activity,
  CheckCircle2,
  Sparkles,
  HardDrive,
  FileText,
  Eye,
  Zap,
} from 'lucide-react';
import type { MemoryItem, MemoryHealthState } from '../../types/memoryHub';

interface MemoryOverviewMetricsProps {
  memories: MemoryItem[];
  health: MemoryHealthState;
  onOpenOptimize: () => void;
}

export const MemoryOverviewMetrics: React.FC<MemoryOverviewMetricsProps> = ({
  memories,
  health,
  onOpenOptimize,
}) => {
  const totalCount = memories.length;

  const episodicCount = memories.filter((m) => m.type === 'EPISODIC').length;
  const semanticCount = memories.filter((m) => m.type === 'SEMANTIC').length;
  const proceduralCount = memories.filter((m) => m.type === 'PROCEDURAL').length;
  const projectCount = memories.filter((m) => m.type === 'PROJECT').length;
  const agentCount = memories.filter((m) => m.type === 'AGENT').length;
  const documentCount = memories.filter((m) => m.type === 'DOCUMENT').length;
  const visualCount = memories.filter((m) => m.type === 'VISUAL').length;

  return (
    <div className="space-y-4 text-left">
      {/* Dynamic Memory Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'TOTAL MEMORIES', count: totalCount, color: 'from-purple-600 to-indigo-600', icon: Brain },
          { label: 'EPISODIC', count: episodicCount, color: 'from-purple-600 to-pink-600', icon: Activity },
          { label: 'SEMANTIC', count: semanticCount, color: 'from-blue-600 to-cyan-500', icon: Layers },
          { label: 'PROCEDURAL', count: proceduralCount, color: 'from-amber-600 to-orange-500', icon: Zap },
          { label: 'PROJECT MEMORY', count: projectCount, color: 'from-emerald-600 to-teal-500', icon: HardDrive },
          { label: 'AGENT MEMORY', count: agentCount, color: 'from-indigo-600 to-purple-600', icon: Brain },
          { label: 'DOCUMENT MEMORY', count: documentCount, color: 'from-cyan-600 to-blue-600', icon: FileText },
          { label: 'VISUAL MEMORY', count: visualCount, color: 'from-violet-600 to-fuchsia-600', icon: Eye },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="glass-card p-3 border-purple-500/20 bg-[#070915]/90 flex flex-col justify-between space-y-1 hover:border-cyan-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-black font-mono text-gray-400 uppercase tracking-wider">
                  {item.label}
                </span>
                <Icon className="w-3.5 h-3.5 text-cyan-400 opacity-80" />
              </div>
              <div className="text-lg font-black text-white font-mono tracking-tight flex items-baseline gap-1">
                {item.count}
                <span className="text-[10px] text-gray-500 font-normal">items</span>
              </div>
              <div className={`h-1 w-full rounded-full bg-gradient-to-r ${item.color}`} />
            </div>
          );
        })}
      </div>

      {/* Memory Health Card */}
      <div className="glass-card p-4 border-emerald-500/30 bg-[#070915] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex flex-col items-center justify-center shrink-0">
            <span className="text-base font-black text-emerald-400 font-mono leading-none">
              {health.overallScore}%
            </span>
            <span className="text-[8px] font-mono text-emerald-300 uppercase font-bold">HEALTH</span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Memory Health &amp; Index Integrity
              </h3>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/40">
                Index: {health.indexHealth}
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-mono text-gray-400 mt-1 flex-wrap">
              <span>Capacity: <strong className="text-white">{health.capacityUsedMB} MB</strong></span>
              <span>•</span>
              <span>Duplicates: <strong className="text-amber-400">{health.duplicatesCount}</strong></span>
              <span>•</span>
              <span>Stale: <strong className="text-gray-300">{health.staleCount}</strong></span>
              <span>•</span>
              <span>Conflicts: <strong className="text-rose-400">{health.conflictsCount}</strong></span>
              <span>•</span>
              <span>Unindexed: <strong className="text-cyan-400">{health.unindexedCount}</strong></span>
              <span>•</span>
              <span>Compression: <strong className="text-purple-300">{health.compressionRatio}</strong></span>
            </div>
          </div>
        </div>

        <button
          onClick={onOpenOptimize}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5 shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" /> Optimize Memory
        </button>
      </div>
    </div>
  );
};
