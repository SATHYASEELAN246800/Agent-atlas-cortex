import React, { useState } from 'react';
import {
  X,
  Terminal,
  Play,
  Power,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import type { SkillItemFull, SkillExecutionLog } from '../../types/skillsLibrary';
import { runSkillTest } from '../../services/skillsRegistry';

interface SkillInspectorDrawerProps {
  skill: SkillItemFull | null;
  onClose: () => void;
  onToggleEnable: (id: string) => void;
}

export const SkillInspectorDrawer: React.FC<SkillInspectorDrawerProps> = ({
  skill,
  onClose,
  onToggleEnable,
}) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'PERMISSIONS' | 'MODELS' | 'TEST_LAB'>('OVERVIEW');
  const [testInput, setTestInput] = useState('Analyze the current project dependencies and recommend optimizations.');
  const [testLog, setTestLog] = useState<SkillExecutionLog | null>(null);
  const [isRunningTest, setIsRunningTest] = useState(false);

  if (!skill) return null;

  const handleExecuteTest = async () => {
    if (!testInput.trim()) return;
    setIsRunningTest(true);
    try {
      const res = await runSkillTest(skill, testInput);
      setTestLog(res);
    } catch {
      // Handled in runSkillTest
    } finally {
      setIsRunningTest(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 max-w-2xl w-full bg-[#060814] border-l border-purple-500/40 z-50 p-6 flex flex-col justify-between shadow-[0_0_50px_rgba(0,0,0,0.9)] backdrop-blur-2xl text-left overflow-y-auto font-sans">
      {/* Drawer Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 p-[1.5px]">
              <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center text-cyan-400 font-extrabold text-sm">
                S
              </div>
            </div>
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                {skill.name}
              </h2>
              <p className="text-xs text-gray-400 font-mono">
                {skill.author} • {skill.version} • {skill.category}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleEnable(skill.id)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold flex items-center gap-1.5 ${
                skill.isEnabled
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                  : 'bg-gray-900 text-gray-400 border border-gray-800'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              {skill.isEnabled ? 'Enabled' : 'Disabled'}
            </button>

            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-900 border border-gray-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center gap-2 border-b border-gray-800 pb-2 text-xs font-mono font-bold">
          <button
            onClick={() => setActiveTab('OVERVIEW')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'OVERVIEW' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('PERMISSIONS')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'PERMISSIONS' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            Security ({skill.securityScore}/100)
          </button>
          <button
            onClick={() => setActiveTab('MODELS')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'MODELS' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            Models &amp; Hardware
          </button>
          <button
            onClick={() => setActiveTab('TEST_LAB')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
              activeTab === 'TEST_LAB' ? 'bg-cyan-600 text-white' : 'text-cyan-400 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" /> Live Test Lab
          </button>
        </div>

        {/* Tab 1: OVERVIEW */}
        {activeTab === 'OVERVIEW' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <h4 className="text-white font-bold text-xs uppercase text-purple-400">Capability Description</h4>
              <p className="text-gray-300 leading-relaxed">{skill.description}</p>
            </div>

            {skill.systemInstructions && (
              <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                <h4 className="text-white font-bold text-xs uppercase text-cyan-400">System Prompt Instructions</h4>
                <pre className="text-cyan-300 text-[11px] whitespace-pre-wrap bg-black p-3 rounded-lg border border-gray-900">
                  {skill.systemInstructions}
                </pre>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-1">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Executions Count</span>
                <div className="text-base font-extrabold text-white">{skill.runsCount.toLocaleString()} runs</div>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-1">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Rating &amp; Source</span>
                <div className="text-base font-extrabold text-amber-400">{skill.rating} ★ ({skill.source})</div>
              </div>
            </div>

            {(skill.linkedinRefUrl || skill.youtubeRefUrl || skill.repoUrl) && (
              <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-500/30 space-y-2">
                <h4 className="font-bold text-purple-300 text-xs flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" /> External References &amp; Repositories
                </h4>
                <div className="space-y-1 text-[11px]">
                  {skill.linkedinRefUrl && (
                    <a href={skill.linkedinRefUrl} target="_blank" rel="noreferrer" className="block text-cyan-300 hover:underline">
                      • LinkedIn Resource Publication
                    </a>
                  )}
                  {skill.youtubeRefUrl && (
                    <a href={skill.youtubeRefUrl} target="_blank" rel="noreferrer" className="block text-rose-300 hover:underline">
                      • YouTube Autonomous Agent Demo
                    </a>
                  )}
                  {skill.repoUrl && (
                    <a href={skill.repoUrl} target="_blank" rel="noreferrer" className="block text-emerald-300 hover:underline">
                      • Open-Source GitHub Repository
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Direct Real-Time Skill Actions */}
            <div className="p-3.5 rounded-xl bg-gray-950 border border-cyan-500/30 space-y-2">
              <h4 className="font-bold text-cyan-300 text-xs">Skill Code &amp; Local Setup Actions</h4>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(skill.systemInstructions || skill.description);
                    alert('Skill code & instructions copied to clipboard!');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-bold hover:bg-cyan-900"
                >
                  📋 Copy Skill Code
                </button>

                <button
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(skill, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${skill.id}.json`;
                    a.click();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-purple-950 border border-purple-500/40 text-purple-300 font-bold hover:bg-purple-900"
                >
                  💾 Download Skill JSON
                </button>

                <button
                  onClick={() => {
                    const cmd = `git clone ${skill.repoUrl || 'https://github.com/agent-atlas/cortex-skills'}`;
                    navigator.clipboard.writeText(cmd);
                    alert(`PowerShell command copied: ${cmd}`);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold hover:bg-emerald-900"
                >
                  ⚡ Copy PowerShell Git Setup
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: PERMISSIONS & SECURITY */}
        {activeTab === 'PERMISSIONS' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between">
              <div>
                <span className="text-gray-400 text-[10px] font-bold uppercase">Security Score</span>
                <div className="text-2xl font-black text-emerald-400">{skill.securityScore} / 100</div>
              </div>
              <span className="px-3 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-bold">
                {skill.securityStatus}
              </span>
            </div>

            <div className="space-y-2">
              <h4 className="text-white font-bold text-xs uppercase">Permission Manifest</h4>
              <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
                <div className="flex justify-between items-center border-b border-gray-900 pb-2">
                  <span className="text-gray-300">Filesystem Access:</span>
                  <span className="text-cyan-300 font-bold">
                    Read: {skill.permissions.filesystem.read ? '✓' : '✕'} | Write: {skill.permissions.filesystem.write ? '✓' : '✕'}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-900 pb-2">
                  <span className="text-gray-300">Network Calls:</span>
                  <span className="text-cyan-300 font-bold">
                    HTTP: {skill.permissions.network.http ? '✓' : '✕'} | API: {skill.permissions.network.externalApi ? '✓' : '✕'}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-900 pb-2">
                  <span className="text-gray-300">Terminal Shell Execution:</span>
                  <span className={skill.permissions.terminal.execute ? 'text-amber-400 font-bold' : 'text-gray-500 font-bold'}>
                    {skill.permissions.terminal.execute ? 'ALLOWED (SANDBOXED)' : 'BLOCKED'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Secrets &amp; Credentials:</span>
                  <span className="text-emerald-400 font-bold">
                    {skill.permissions.secrets.read ? 'Allowed' : 'REDACTED (Safe)'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: MODELS & HARDWARE */}
        {activeTab === 'MODELS' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <h4 className="text-white font-bold text-xs uppercase text-cyan-400">Supported Model Runtimes</h4>
              <div className="flex flex-wrap gap-2">
                {skill.models.map((m, idx) => (
                  <span key={idx} className="px-3 py-1 rounded bg-purple-950 text-purple-300 border border-purple-500/40 font-bold">
                    {m}
                  </span>
                ))}
              </div>
              <div className="text-[11px] text-gray-400 pt-1">
                Recommended Router Selection: <strong className="text-cyan-300">{skill.recommendedModel}</strong>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <h4 className="text-white font-bold text-xs uppercase text-purple-400">Hardware Requirements</h4>
              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="p-2.5 rounded-lg bg-black border border-gray-900">
                  <div className="text-gray-500 text-[10px]">CPU</div>
                  <div className="font-bold text-white">{skill.hardware.cpu}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-black border border-gray-900">
                  <div className="text-gray-500 text-[10px]">RAM</div>
                  <div className="font-bold text-white">{skill.hardware.ram}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-black border border-gray-900">
                  <div className="text-gray-500 text-[10px]">VRAM</div>
                  <div className="font-bold text-white">{skill.hardware.vram}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: LIVE TEST LAB */}
        {activeTab === 'TEST_LAB' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="space-y-2">
              <label className="text-gray-400 font-bold uppercase text-[10px]">Test Prompt Input</label>
              <textarea
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                rows={3}
                className="w-full p-3 bg-black border border-gray-800 rounded-xl text-white outline-none focus:border-cyan-400 text-xs"
              />
              <button
                onClick={handleExecuteTest}
                disabled={isRunningTest}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
              >
                {isRunningTest ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                {isRunningTest ? 'Executing Skill with Local Model...' : 'RUN LIVE SKILL TEST'}
              </button>
            </div>

            {testLog && (
              <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
                <div className="flex items-center justify-between border-b border-gray-900 pb-2">
                  <span className="text-emerald-400 font-bold text-xs">STATUS: {testLog.status}</span>
                  <span className="text-gray-400 text-[10px]">{testLog.latencyMs}ms • {testLog.tokensUsed} tokens</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Execution Output</span>
                  <div className="p-3 rounded-lg bg-black text-cyan-300 leading-relaxed text-[11px]">
                    {testLog.outputSnippet}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Execution Logs</span>
                  <div className="p-2.5 rounded-lg bg-black/80 text-gray-400 text-[10px] space-y-0.5 max-h-32 overflow-y-auto">
                    {testLog.logs.map((l, i) => (
                      <div key={i}>{l}</div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-gray-800 text-right">
        <button onClick={onClose} className="px-5 py-2 rounded-xl bg-gray-900 text-white font-bold text-xs">
          Close Inspector
        </button>
      </div>
    </div>
  );
};
