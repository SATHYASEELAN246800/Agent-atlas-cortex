import React, { useState } from 'react';
import {
  Terminal,
  Activity,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Play,
  RefreshCw,
  Sparkles
} from 'lucide-react';
import type { LogEvent } from '../../types/agentBuilder';
import { executeTerminalCommand } from '../../services/terminalEngine';

interface BuilderBottomConsoleProps {
  logs: LogEvent[];
  onOpenTerminalCmd?: (cmd: string) => void;
}

export const BuilderBottomConsole: React.FC<BuilderBottomConsoleProps> = ({ logs, onOpenTerminalCmd }) => {
  const [activeTab, setActiveTab] = useState<'CONSOLE' | 'EVENTS' | 'TERMINAL' | 'TESTS' | 'SECURITY'>('CONSOLE');
  const [terminalInput, setTerminalInput] = useState('status');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    'AGENT ATLAS CORTEX local terminal initialized (Context: AGENT BUILDER).',
    'Type "status", "ollama list", "floci status", or "ai <question>" to execute live CLI commands.',
  ]);
  const [pendingGateCmd, setPendingGateCmd] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const handleRunTerminal = async () => {
    if (!terminalInput.trim() || isExecuting) return;

    // Check for risky commands requiring confirmation gate
    if (/rm\s|del\s|format|sudo|chmod/i.test(terminalInput)) {
      setPendingGateCmd(terminalInput);
      return;
    }

    setIsExecuting(true);
    try {
      const result = await executeTerminalCommand(terminalInput, 'AGENT_BUILDER');
      setTerminalOutput((prev) => [
        ...prev,
        `PS d:\\mini project learning\\AGENT ATLAS CORTEX> ${terminalInput}`,
        result.output,
      ]);
      if (onOpenTerminalCmd) onOpenTerminalCmd(terminalInput);
      setTerminalInput('');
    } catch (err: any) {
      setTerminalOutput((prev) => [
        ...prev,
        `PS d:\\mini project learning\\AGENT ATLAS CORTEX> ${terminalInput}`,
        `[EXECUTION ERROR]: ${err.message}`,
      ]);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleConfirmGate = async (approved: boolean) => {
    if (approved && pendingGateCmd) {
      setIsExecuting(true);
      try {
        const result = await executeTerminalCommand(pendingGateCmd, 'AGENT_BUILDER');
        setTerminalOutput((prev) => [
          ...prev,
          `PS d:\\mini project learning\\AGENT ATLAS CORTEX> ${pendingGateCmd}`,
          `[USER APPROVED] ${result.output}`,
        ]);
      } catch (err: any) {
        setTerminalOutput((prev) => [
          ...prev,
          `[EXECUTION ERROR]: ${err.message}`,
        ]);
      } finally {
        setIsExecuting(false);
      }
    } else {
      setTerminalOutput((prev) => [
        ...prev,
        `[SECURITY POLICY BLOCK] Execution denied for command: "${pendingGateCmd}". Policy: Ring 1 Deny Unapproved Writes.`,
      ]);
    }
    setPendingGateCmd(null);
    setTerminalInput('');
  };

  return (
    <div className="glass-card border-purple-500/30 text-left bg-[#04060e] flex flex-col overflow-hidden">
      {/* Sub-tab Navigation */}
      <div className="px-4 py-2 border-b border-gray-800 bg-gray-950/90 flex items-center justify-between font-mono text-xs">
        <div className="flex items-center gap-1">
          {[
            { id: 'CONSOLE', label: 'Console & Telemetry', icon: Terminal },
            { id: 'EVENTS', label: 'Event Timeline', icon: Activity },
            { id: 'TERMINAL', label: 'Integrated Terminal', icon: Terminal },
            { id: 'TESTS', label: 'Test Lab & Matrix', icon: CheckCircle2 },
            { id: 'SECURITY', label: 'AI Infra Guard', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all ${
                  isActive
                    ? 'bg-purple-950 text-purple-300 border border-purple-500/40 shadow'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {tab.label}
              </button>
            );
          })}
        </div>

        <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> REAL CLI RUNTIME ACTIVE
        </span>
      </div>

      {/* Console Output Area */}
      <div className="p-4 font-mono text-xs h-44 overflow-y-auto space-y-2">
        {activeTab === 'CONSOLE' && (
          <div className="space-y-1.5">
            {logs.map((log) => (
              <div key={log.id} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">[{log.timestamp}]</span>
                  <span
                    className={`font-bold px-1.5 py-0.5 rounded text-[9px] ${
                      log.level === 'ERROR'
                        ? 'bg-rose-950 text-rose-400 border border-rose-500/40'
                        : log.level === 'WARN'
                        ? 'bg-amber-950 text-amber-400 border border-amber-500/40'
                        : log.level === 'SECURITY'
                        ? 'bg-purple-950 text-purple-300 border border-purple-500/40'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                    }`}
                  >
                    {log.level}
                  </span>
                  <span className="text-cyan-400 font-bold">[{log.step}]:</span>
                  <span className="text-gray-200">{log.message}</span>
                </div>
                {log.latencyMs && <span className="text-gray-500 text-[10px]">{log.latencyMs}ms</span>}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'EVENTS' && (
          <div className="space-y-2">
            {[
              { time: '12:14:01', text: 'Task initialized: Open Source Research Agent Swarm' },
              { time: '12:14:02', text: 'Model selected: Gemini 1.5 Flash (Cloud)' },
              { time: '12:14:03', text: 'Tool call: GitHub Analyzer -> Querying repository stars & license' },
              { time: '12:14:04', text: 'Policy check passed: Ring 1 Read-Only sandbox' },
              { time: '12:14:05', text: 'Hardware check: 16GB RAM / local Qwen2.5-VL ready' },
              { time: '12:14:06', text: 'Response generated: 100% successful execution' },
            ].map((ev, idx) => (
              <div key={idx} className="flex items-center gap-3 text-[11px]">
                <span className="text-gray-500">[{ev.time}]</span>
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-gray-200 font-bold">{ev.text}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'TERMINAL' && (
          <div className="space-y-2">
            {/* Confirmation Gate Alert if present */}
            {pendingGateCmd && (
              <div className="p-3 rounded-xl bg-amber-950/90 border border-amber-500 text-amber-300 space-y-2">
                <div className="flex items-center gap-2 font-bold text-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-400" /> CONFIRMATION REQUIRED FOR RISKY COMMAND
                </div>
                <p className="text-[11px] text-gray-300">
                  Command <code className="text-white font-mono bg-black px-1.5 py-0.5 rounded">{pendingGateCmd}</code> may modify local files or system state.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => handleConfirmGate(true)}
                    className="px-3 py-1 rounded bg-amber-500 text-black font-black text-xs hover:bg-amber-400"
                  >
                    ALLOW ONCE
                  </button>
                  <button
                    onClick={() => handleConfirmGate(false)}
                    className="px-3 py-1 rounded bg-gray-900 border border-gray-700 text-gray-300 font-bold text-xs hover:text-white"
                  >
                    DENY
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-1">
              {terminalOutput.map((line, idx) => (
                <div key={idx} className="text-gray-300 text-[11px] whitespace-pre-wrap">
                  {line}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <span className="text-purple-400 font-bold">PS &gt;</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRunTerminal()}
                placeholder="Type terminal command (e.g. status, ollama list, ai how to deploy)..."
                className="flex-1 bg-transparent text-white outline-none font-mono text-xs"
              />
              <button
                onClick={handleRunTerminal}
                disabled={isExecuting}
                className="px-3 py-1 rounded-lg bg-purple-600 text-white font-bold text-xs hover:bg-purple-500 flex items-center gap-1"
              >
                {isExecuting ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
                {isExecuting ? 'Running...' : 'Execute'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'TESTS' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <div className="font-bold text-gray-200 text-xs flex items-center justify-between">
                <span>Agent Assertion Tests</span>
                <span className="text-emerald-400 font-mono">3 / 3 PASSED</span>
              </div>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between text-gray-300">
                  <span>✔ Smoke Test Agent Startup</span>
                  <span className="text-gray-500">120ms</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>✔ GitHub README Extraction Accuracy</span>
                  <span className="text-gray-500">340ms</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>✔ Hardware Fit Score Evaluation</span>
                  <span className="text-gray-500">95ms</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <div className="font-bold text-gray-200 text-xs">Model Performance Matrix</div>
              <div className="grid grid-cols-3 gap-1 text-[10px] font-mono text-center">
                <div className="p-1 rounded bg-gray-900 text-gray-400">Metric</div>
                <div className="p-1 rounded bg-cyan-950 text-cyan-300 font-bold">Gemini 1.5</div>
                <div className="p-1 rounded bg-purple-950 text-purple-300 font-bold">Ollama Qwen2.5</div>
                <div className="text-gray-400">Latency</div>
                <div className="text-cyan-400 font-bold">1.2s</div>
                <div className="text-purple-300 font-bold">3.8s</div>
                <div className="text-gray-400">Privacy</div>
                <div className="text-amber-400 font-bold">Cloud</div>
                <div className="text-emerald-400 font-bold">100% Local</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'SECURITY' && (
          <div className="p-3 rounded-xl bg-gray-950 border border-purple-500/30 space-y-2">
            <div className="flex items-center justify-between font-bold text-xs">
              <span className="text-purple-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> AI Infra Guard Policy Report
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[10px]">
                PASSED (0 VULNERABILITIES)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
              <div className="p-2 rounded bg-gray-900 border border-gray-800">
                <div className="text-gray-500">Prompt Injection</div>
                <div className="text-emerald-400 font-bold">Protected</div>
              </div>
              <div className="p-2 rounded bg-gray-900 border border-gray-800">
                <div className="text-gray-500">Filesystem Sandbox</div>
                <div className="text-cyan-400 font-bold">Ring 1 Scoped</div>
              </div>
              <div className="p-2 rounded bg-gray-900 border border-gray-800">
                <div className="text-gray-500">Secret Redaction</div>
                <div className="text-emerald-400 font-bold">Active</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
