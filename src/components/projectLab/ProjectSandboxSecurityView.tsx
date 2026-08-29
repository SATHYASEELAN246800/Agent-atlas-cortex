import React, { useState } from 'react';
import { ShieldCheck, Lock, Cloud, CheckCircle2 } from 'lucide-react';
import type { SafeAnalysisResult } from '../../types/projectLab';

interface ProjectSandboxSecurityViewProps {
  analysis: SafeAnalysisResult;
}

export const ProjectSandboxSecurityView: React.FC<ProjectSandboxSecurityViewProps> = ({ analysis }) => {
  const [sandboxMode, setSandboxMode] = useState<'SAFE' | 'BALANCED' | 'FULL_ACCESS'>('SAFE');
  const [flociOnline, setFlociOnline] = useState(true);

  return (
    <div className="space-y-6 text-left pb-12">
      {/* Header */}
      <div className="glass-card p-6 border-purple-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" /> SANDBOX, SECURITY AUDIT &amp; LOCAL CLOUD
            </h1>
            <p className="text-xs text-gray-400">
              Enforce process isolation, inspect prompt injection threats, and route AWS cloud SDK calls to the local Floci emulator.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
            SECURITY SCORE: {analysis.securityPreflight.score} / 100
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sandbox Controls */}
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-cyan-400" /> Process &amp; Filesystem Sandbox Controls
          </h3>

          <div className="flex gap-2">
            {(['SAFE', 'BALANCED', 'FULL_ACCESS'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setSandboxMode(mode)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
                  sandboxMode === mode
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md'
                    : 'bg-gray-950 text-gray-400 border border-gray-800'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2 text-xs font-mono">
            <div className="flex justify-between text-gray-400">
              <span>Filesystem Scope:</span>
              <span className="text-emerald-400 font-bold">{analysis.securityPreflight.fileAccess}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Raw Shell Exec:</span>
              <span className="text-emerald-400 font-bold">{analysis.securityPreflight.shellExecution ? 'ALLOWED' : 'BLOCKED'}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Prompt Injection Vector:</span>
              <span className="text-emerald-400 font-bold">{analysis.securityPreflight.promptInjectionRisk} RISK</span>
            </div>
          </div>
        </div>

        {/* Local Cloud Floci Emulator */}
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Cloud className="w-4 h-4 text-purple-400" /> Local Cloud Floci Emulator
            </h3>
            <button
              onClick={() => setFlociOnline(!flociOnline)}
              className={`px-3 py-1 rounded-full text-xs font-bold font-mono border ${
                flociOnline ? 'bg-emerald-950 text-emerald-400 border-emerald-500/40' : 'bg-gray-900 text-gray-500 border-gray-800'
              }`}
            >
              {flociOnline ? '● READY (127.0.0.1:4566)' : 'OFFLINE'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            {['S3 Storage', 'Lambda Exec', 'DynamoDB', 'SQS Queues', 'IAM Policy', 'KMS Keys'].map((svc) => (
              <div key={svc} className="p-2.5 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between">
                <span className="text-gray-300 font-bold">{svc}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
