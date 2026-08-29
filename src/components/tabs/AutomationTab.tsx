import React from 'react';
import { Zap, Play } from 'lucide-react';

export const AutomationTab: React.FC = () => {
  const workflows = [
    { name: 'Daily GitHub Repo Sync & Dependency Scan', trigger: 'Schedule (Every 24h)', status: 'Active', lastRun: '2 hours ago' },
    { name: 'Automated Red-Teaming Security Audit', trigger: 'On Model Load', status: 'Active', lastRun: '5 hours ago' },
    { name: 'PDF Ingestion & ChromaDB Re-index', trigger: 'File System Watcher', status: 'Paused', lastRun: '1 day ago' },
  ];

  return (
    <div className="space-y-6 text-left pb-12">
      {/* Header Banner */}
      <div className="glass-card p-6 border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-400" /> Automation Hub — Scheduled Workflows &amp; Webhooks
          </h1>
          <p className="text-xs text-gray-400">
            Schedule recurring agent tasks, file system watchers, and automated security scans on your local machine.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {workflows.map((wf, idx) => (
          <div key={idx} className="glass-card p-5 border-amber-500/20 flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">{wf.name}</h3>
              <div className="text-xs text-gray-400 font-mono">Trigger: {wf.trigger} • Last Run: {wf.lastRun}</div>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                {wf.status}
              </span>
              <button className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-white">
                <Play className="w-4 h-4 fill-white" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
