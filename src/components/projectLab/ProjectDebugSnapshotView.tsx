import React, { useState } from 'react';
import { Camera, Clock, Download, Layers } from 'lucide-react';
import type { DebugTimelineItem } from '../../types/projectLab';

export const ProjectDebugSnapshotView: React.FC = () => {
  const [timeline] = useState<DebugTimelineItem[]>([
    {
      id: 'dt-1',
      stage: 'Prompt',
      title: 'Received User Prompt',
      summary: '"Analyze research papers inside ./docs and extract key metrics"',
      latencyMs: 5,
      timestamp: '12:04:10',
    },
    {
      id: 'dt-2',
      stage: 'Model',
      title: 'Dispatched to Ollama Qwen2.5-VL 7B',
      summary: 'Prompt tokenized (124 tokens). Hardware fit VRAM loaded.',
      latencyMs: 180,
      modelUsed: 'Qwen2.5-VL 7B',
      timestamp: '12:04:11',
    },
    {
      id: 'dt-3',
      stage: 'Reasoning',
      title: 'ReAct Thought Step 1',
      summary: 'Action: Search local ChromaDB vector store for chunk relevance.',
      latencyMs: 120,
      timestamp: '12:04:12',
    },
    {
      id: 'dt-4',
      stage: 'Tool Call',
      title: 'Invoked ChromaDB Search Tool',
      summary: 'Query: "benchmarks performance metrics". Returned 4 chunks.',
      latencyMs: 65,
      timestamp: '12:04:13',
    },
    {
      id: 'dt-5',
      stage: 'Response',
      title: 'Synthesized Final Markdown Answer',
      summary: 'Streamed 240 response tokens to client.',
      latencyMs: 310,
      timestamp: '12:04:14',
    },
  ]);

  const [snapshots, setSnapshots] = useState([
    { id: 'snap-1', name: 'Snapshot-2026-08-28-v1.0', date: '2026-08-28 12:00', size: '14.2 MB', health: '92/100' },
  ]);

  const [isCreatingSnap, setIsCreatingSnap] = useState(false);

  const handleCreateSnapshot = () => {
    setIsCreatingSnap(true);
    setTimeout(() => {
      setSnapshots((prev) => [
        {
          id: `snap-${Date.now()}`,
          name: `Snapshot-${new Date().toISOString().slice(0, 10)}-v1.${prev.length + 1}`,
          date: new Date().toLocaleString(),
          size: '14.8 MB',
          health: '95/100',
        },
        ...prev,
      ]);
      setIsCreatingSnap(false);
    }, 800);
  };

  return (
    <div className="space-y-6 text-left pb-12">
      {/* Header */}
      <div className="glass-card p-6 border-purple-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              <Camera className="w-5 h-5 text-purple-400" /> VISUAL DEBUG TIMELINE &amp; REPRODUCIBLE SNAPSHOTS
            </h1>
            <p className="text-xs text-gray-400">
              Inspect step-by-step execution telemetry without revealing raw chain-of-thought, and save reproducible project state snapshots.
            </p>
          </div>

          <button
            onClick={handleCreateSnapshot}
            disabled={isCreatingSnap}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5 disabled:opacity-50"
          >
            <Camera className="w-4 h-4" /> {isCreatingSnap ? 'Capturing State...' : 'SAVE REPRODUCIBLE SNAPSHOT'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Visual Debug Timeline */}
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-cyan-400" /> Real-time Execution Telemetry Timeline
          </h3>

          <div className="space-y-3 relative font-mono text-xs">
            <div className="absolute left-3.5 top-3 bottom-3 w-0.5 bg-gray-800 pointer-events-none" />
            {timeline.map((item) => (
              <div key={item.id} className="relative pl-8 space-y-1">
                <div className="absolute left-2 top-1 w-3 h-3 rounded-full bg-cyan-400 border-2 border-black" />
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{item.stage}: {item.title}</span>
                  <span className="text-[10px] text-cyan-400 font-bold">{item.latencyMs}ms</span>
                </div>
                <p className="text-[11px] text-gray-400">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Snapshots List */}
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-purple-400" /> Project Snapshots History
          </h3>

          <div className="space-y-2 font-mono text-xs">
            {snapshots.map((s) => (
              <div key={s.id} className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">{s.name}</div>
                  <div className="text-[10px] text-gray-500">{s.date} • {s.size}</div>
                </div>
                <button className="px-3 py-1 rounded-lg bg-gray-900 border border-gray-800 text-cyan-400 hover:text-white flex items-center gap-1 text-[11px]">
                  <Download className="w-3.5 h-3.5" /> Restore / Export
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
