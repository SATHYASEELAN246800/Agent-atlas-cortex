import React, { useState } from 'react';
import { Terminal, Copy, Play, Check, ShieldAlert, Sparkles, X, Trash2, RefreshCw } from 'lucide-react';
import type { TerminalCommand } from '../../types';
import { executeTerminalCommand } from '../../services/terminalEngine';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab?: string;
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({ isOpen, onClose, activeTab = 'dashboard' }) => {
  const [history, setHistory] = useState<TerminalCommand[]>([
    {
      id: 'c-1',
      command: 'status',
      output: '[HOST SERVER TELEMETRY PROFILE]\nOS: Windows 11 x64 (PowerShell 7)\nCPU Cores: 8 Threads | System RAM: 16 GB\nGPU Acceleration: DirectML / CUDA ready\nOllama Engine: ONLINE (http://localhost:11434)',
      exitCode: 0,
      timestamp: '10:24:05',
    },
    {
      id: 'c-2',
      command: 'ai how to run Qwen2.5-VL OCR model?',
      output: '[AI TERMINAL ASSISTANT]\nTo execute local vision OCR, run:\n  ollama run qwen2.5vl:7b-q4_K_M\nThen connect the vision model endpoint in Agent Builder.',
      exitCode: 0,
      timestamp: '10:23:51',
    },
  ]);

  const [inputCmd, setInputCmd] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDangerousCmd, setConfirmDangerousCmd] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  if (!isOpen) return null;

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleRunCommand = async (cmdStr: string) => {
    if (!cmdStr.trim() || isExecuting) return;

    // Dangerous command check
    const isDangerous =
      cmdStr.includes('rm -rf') ||
      cmdStr.includes('format') ||
      cmdStr.includes('sudo rm') ||
      cmdStr.includes('dd if=');

    if (isDangerous && !confirmDangerousCmd) {
      setConfirmDangerousCmd(cmdStr);
      return;
    }

    setConfirmDangerousCmd(null);
    setIsExecuting(true);

    try {
      const res = await executeTerminalCommand(cmdStr, activeTab);
      const newCmd: TerminalCommand = {
        id: `c-${Date.now()}`,
        command: cmdStr,
        output: res.output,
        exitCode: res.exitCode,
        timestamp: res.timestamp,
        isDangerous,
      };

      setHistory((prev) => [...prev, newCmd]);
      setInputCmd('');
    } catch (err: any) {
      const errCmd: TerminalCommand = {
        id: `c-${Date.now()}`,
        command: cmdStr,
        output: `Execution Error: ${err.message}`,
        exitCode: 1,
        timestamp: new Date().toLocaleTimeString(),
      };
      setHistory((prev) => [...prev, errCmd]);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-[480px] bg-[#070a12] border-t-2 border-purple-500/40 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] flex flex-col text-left font-mono">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-[#090d18] border-b border-gray-800">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-cyan-400" />
          <span className="text-sm font-bold text-white tracking-wide font-sans flex items-center gap-2">
            AgentDock Integrated Terminal <span className="text-xs text-purple-400 font-mono">[Tab: {activeTab.toUpperCase()}]</span>
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
            REAL TIME CLI ENGINE
          </span>
        </div>

        <div className="flex items-center gap-3 font-sans">
          <button
            onClick={() => setHistory([])}
            className="text-xs text-gray-400 hover:text-rose-400 flex items-center gap-1 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Buffer
          </button>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Quick Action Suggestion Chips tailored to current tab */}
      <div className="px-6 py-1.5 bg-[#050810] border-b border-gray-900 flex items-center gap-2 overflow-x-auto text-[10px]">
        <span className="text-gray-500 font-bold shrink-0">QUICK CMDS:</span>
        {[
          { label: 'ai ask question', cmd: 'ai explain agent architecture' },
          { label: 'status check', cmd: 'status' },
          { label: 'ollama list', cmd: 'ollama list' },
          { label: 'floci s3 ls', cmd: 'awslocal s3 ls' },
          { label: 'c2pa verify', cmd: 'c2pa verify sample_image.png' },
          { label: 'security scan', cmd: 'security scan' },
        ].map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleRunCommand(chip.cmd)}
            className="px-2 py-0.5 rounded bg-gray-900 hover:bg-purple-950 text-gray-300 hover:text-purple-200 border border-gray-800 shrink-0 font-mono"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Dangerous Confirmation Warning */}
      {confirmDangerousCmd && (
        <div className="p-4 bg-rose-950/90 border-b border-rose-500/50 flex items-center justify-between text-xs font-sans text-rose-200">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
            <span>
              <strong>DANGEROUS COMMAND DETECTED:</strong> "{confirmDangerousCmd}". Requires manual confirmation before execution.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleRunCommand(confirmDangerousCmd)}
              className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded font-bold"
            >
              Confirm &amp; Run
            </button>
            <button onClick={() => setConfirmDangerousCmd(null)} className="px-3 py-1 bg-gray-800 text-gray-300 rounded">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Main Terminal History Display */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs font-mono">
        {history.map((item) => (
          <div key={item.id} className="space-y-1.5 p-3 rounded-xl bg-gray-900/60 border border-gray-800/80">
            <div className="flex items-center justify-between text-gray-400">
              <div className="flex items-center gap-2">
                <span className="text-cyan-400 font-bold">$</span>
                <span className="text-purple-300 font-semibold">{item.command}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-gray-500">{item.timestamp}</span>
                <button
                  onClick={() => handleCopy(item.id, item.command)}
                  className="hover:text-cyan-400 transition-colors"
                >
                  {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
            <pre className={`text-[11px] whitespace-pre-wrap ${item.exitCode === 0 ? 'text-emerald-300' : 'text-rose-400'}`}>
              {item.output}
            </pre>
          </div>
        ))}

        {isExecuting && (
          <div className="flex items-center gap-2 text-cyan-400 text-xs italic">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Executing command in real-time engine...
          </div>
        )}
      </div>

      {/* Terminal Input Line */}
      <div className="p-3 bg-[#090d18] border-t border-gray-800 flex items-center gap-3">
        <span className="text-cyan-400 font-bold">$</span>
        <input
          type="text"
          value={inputCmd}
          onChange={(e) => setInputCmd(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleRunCommand(inputCmd);
          }}
          placeholder="Type 'ai <question>', 'status', 'ollama list', 'floci status', or shell command and press Enter..."
          className="flex-1 bg-transparent text-xs text-white placeholder-gray-600 outline-none"
        />
        <button
          onClick={() => handleRunCommand(inputCmd)}
          disabled={isExecuting}
          className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-sans text-xs font-bold flex items-center gap-1.5 shadow-lg"
        >
          {isExecuting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          {isExecuting ? 'Running...' : 'Execute'}
        </button>
      </div>
    </div>
  );
};
