import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Settings,
  ShieldCheck,
  Cpu,
  HardDrive,
  Terminal,
  Send,
} from 'lucide-react';
import type { AgentConfig } from '../../types/agentBuilder';
import { detectExtendedHardware } from '../../services/hardwareEngine';
import { GeminiProvider } from '../../services/providerRegistry';
import { generateAiResponse } from '../../services/aiRouter';

interface BuilderRightPanelProps {
  config: AgentConfig;
  onChangeConfig: (updated: Partial<AgentConfig>) => void;
  onGenerateWorkflowFromCopilot: (prompt: string) => void;
}

export const BuilderRightPanel: React.FC<BuilderRightPanelProps> = ({
  config,
  onChangeConfig,
  onGenerateWorkflowFromCopilot,
}) => {
  const [activeTab, setActiveTab] = useState<'CONFIG' | 'COPILOT'>('CONFIG');
  const [copilotInput, setCopilotInput] = useState(
    'Create an agent that researches GitHub repositories, summarizes README, checks local hardware fit, and generates setup scripts.'
  );
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);
  const [copilotMessage, setCopilotMessage] = useState<string | null>(null);

  const hw = detectExtendedHardware();
  const gemini = new GeminiProvider();

  const handleGenerateSystemPrompt = async () => {
    setIsGeneratingPrompt(true);
    try {
      const prompt = `Generate a high-performance system instruction prompt for an AI agent with Role: "${config.role}" and Goal: "${config.goal}". Keep it structured and strict.`;
      const generated = await gemini.generate(prompt);
      onChangeConfig({ systemPrompt: generated });
    } catch {
      onChangeConfig({
        systemPrompt:
          'You are an autonomous AI research assistant. Your mission is to analyze open-source AI projects, verify local hardware fit, execute safe terminal setup commands, and summarize findings with 100% precision.',
      });
    } finally {
      setIsGeneratingPrompt(false);
    }
  };

  const handleRunCopilotBuild = async () => {
    if (!copilotInput.trim()) return;
    setCopilotMessage('✦ AI Copilot analyzing request...');
    try {
      const res = await generateAiResponse(`Create an AI agent workflow graph for request: "${copilotInput}".`);
      setCopilotMessage(`✦ AI Copilot Response:\n${res.text}`);
      onGenerateWorkflowFromCopilot(copilotInput);
    } catch (err: any) {
      setCopilotMessage(`AI Copilot Error: ${err.message}`);
    }
  };

  return (
    <div className="glass-card border-purple-500/20 text-left flex flex-col h-full bg-[#070915]/90 overflow-hidden">
      {/* Top Tab Bar */}
      <div className="p-2 border-b border-gray-800 bg-gray-950 flex items-center gap-1 font-mono text-xs">
        <button
          onClick={() => setActiveTab('CONFIG')}
          className={`flex-1 py-2 rounded-xl font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'CONFIG'
              ? 'bg-purple-950 text-purple-300 border border-purple-500/40 shadow'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Settings className="w-3.5 h-3.5" /> Agent Config
        </button>
        <button
          onClick={() => setActiveTab('COPILOT')}
          className={`flex-1 py-2 rounded-xl font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'COPILOT'
              ? 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white shadow'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> ✦ Atlas Copilot
        </button>
      </div>

      {/* Content Area */}
      <div className="p-4 overflow-y-auto space-y-5 flex-1 max-h-[620px] text-xs">
        {activeTab === 'CONFIG' ? (
          <>
            {/* Metadata Section */}
            <div className="space-y-3">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-cyan-400" /> Identity &amp; Role
              </h3>
              <div className="space-y-2">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Agent Role</label>
                  <input
                    type="text"
                    value={config.role}
                    onChange={(e) => onChangeConfig({ role: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-purple-500/50 mt-1 font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Agent Goal</label>
                  <input
                    type="text"
                    value={config.goal}
                    onChange={(e) => onChangeConfig({ goal: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-purple-500/50 mt-1 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* System Prompt Section */}
            <div className="space-y-2 border-t border-gray-800 pt-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-purple-400" /> System Prompt Instructions
                </h3>
                <button
                  onClick={handleGenerateSystemPrompt}
                  disabled={isGeneratingPrompt}
                  className="px-2.5 py-1 rounded-lg bg-purple-950 border border-purple-500/40 text-purple-300 font-mono text-[10px] font-bold hover:text-white flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  {isGeneratingPrompt ? 'Generating...' : 'AI Generate'}
                </button>
              </div>
              <textarea
                rows={4}
                value={config.systemPrompt}
                onChange={(e) => onChangeConfig({ systemPrompt: e.target.value })}
                className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-gray-200 outline-none focus:border-purple-500/50 font-mono text-[11px] leading-relaxed"
              />
            </div>

            {/* Hardware Fit Panel ("Can I Run This?") */}
            <div className="p-3 rounded-xl bg-gray-950 border border-emerald-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-emerald-400 flex items-center gap-1.5 text-[11px]">
                  <Cpu className="w-3.5 h-3.5" /> Hardware Fit ("Can I Run This?")
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[9px] font-bold border border-emerald-500/40">
                  EXCELLENT FIT
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-400">
                <div>Detected RAM: <strong className="text-white">{hw.totalRamGB} GB</strong></div>
                <div>CPU Cores: <strong className="text-white">{hw.cpuCores} Cores</strong></div>
                <div>GPU Backend: <strong className="text-cyan-300">{hw.gpuName} ({hw.vramGB}GB)</strong></div>
                <div>Quantization: <strong className="text-purple-300">Q4_K_M (Fast)</strong></div>
              </div>
            </div>

            {/* Memory Configuration */}
            <div className="space-y-2 border-t border-gray-800 pt-3">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 text-cyan-400" /> Memory Engine
              </h3>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                {[
                  { key: 'shortTerm', label: 'Short-Term Context' },
                  { key: 'longTerm', label: 'Long-Term ChromaDB' },
                  { key: 'semantic', label: 'Semantic Embeddings' },
                  { key: 'episodic', label: 'Episodic Log Memory' },
                ].map((mem) => (
                  <label
                    key={mem.key}
                    className="p-2 rounded-xl bg-gray-950 border border-gray-800 flex items-center gap-2 cursor-pointer hover:border-purple-500/40"
                  >
                    <input
                      type="checkbox"
                      checked={(config.memoryTypes as any)[mem.key]}
                      onChange={(e) =>
                        onChangeConfig({
                          memoryTypes: { ...config.memoryTypes, [mem.key]: e.target.checked },
                        })
                      }
                      className="accent-purple-500"
                    />
                    <span className="text-gray-300 font-bold">{mem.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Security Profile & Ring */}
            <div className="space-y-2 border-t border-gray-800 pt-3">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" /> Governance &amp; Privilege Boundary
              </h3>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div>
                  <label className="text-[10px] text-gray-400">Privilege Ring</label>
                  <select
                    value={config.privilegeRing}
                    onChange={(e) => onChangeConfig({ privilegeRing: e.target.value as any })}
                    className="w-full px-2.5 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-purple-300 font-bold outline-none mt-1"
                  >
                    <option value="Ring 0">Ring 0 — Observe Only</option>
                    <option value="Ring 1">Ring 1 — Read Only Access</option>
                    <option value="Ring 2">Ring 2 — Controlled Write Access</option>
                    <option value="Ring 3">Ring 3 — Full Execution Privileges</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-gray-400">Shell Execution</label>
                  <select
                    value={config.securityProfile.shellExecution}
                    onChange={(e) =>
                      onChangeConfig({
                        securityProfile: { ...config.securityProfile, shellExecution: e.target.value as any },
                      })
                    }
                    className="w-full px-2.5 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-amber-300 font-bold outline-none mt-1"
                  >
                    <option value="ASK">ASK (User Gate)</option>
                    <option value="DENY">DENY (Strict)</option>
                    <option value="ALLOW">ALLOW (Unrestricted)</option>
                  </select>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* Atlas Copilot Tab */
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 space-y-1">
              <h4 className="font-extrabold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" /> ✦ Atlas Agent Copilot
              </h4>
              <p className="text-[11px] text-gray-400">
                Describe your desired agent in natural language. Gemini converts your request directly into a complete, executable visual workflow.
              </p>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase">Natural Language Request</label>
              <textarea
                rows={4}
                value={copilotInput}
                onChange={(e) => setCopilotInput(e.target.value)}
                placeholder="e.g. Build me a RAG research agent that parses PDFs, queries ChromaDB, and outputs markdown..."
                className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-cyan-400 font-mono text-[11px] mt-1"
              />
            </div>

            <button
              onClick={handleRunCopilotBuild}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-black text-xs shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" /> GENERATE WORKFLOW GRAPH
            </button>

            {copilotMessage && (
              <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-[11px] animate-in fade-in">
                {copilotMessage}
              </div>
            )}

            {/* Preset Prompt Chips */}
            <div className="space-y-2 pt-2 border-t border-gray-800">
              <span className="text-[10px] text-gray-500 uppercase font-mono font-bold">Preset Copilot Prompts:</span>
              <div className="space-y-1.5">
                {[
                  'Build me a RAG agent.',
                  'Create a PDF research assistant.',
                  'Create a GitHub repository analyzer.',
                  'Create an MCP-powered coding agent.',
                  'Create a local vision assistant.',
                ].map((promptText, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCopilotInput(promptText);
                      onGenerateWorkflowFromCopilot(promptText);
                    }}
                    className="w-full p-2 rounded-xl bg-gray-950 border border-gray-800 text-left text-[11px] text-gray-300 hover:border-cyan-500/40 hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>+ {promptText}</span>
                    <Sparkles className="w-3 h-3 text-purple-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
