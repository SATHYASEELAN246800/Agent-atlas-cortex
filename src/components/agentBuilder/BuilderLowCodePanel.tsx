import React, { useState } from 'react';
import { Code2, Copy, Sparkles, Wrench, CheckCircle2, Play } from 'lucide-react';
import type { AgentConfig } from '../../types/agentBuilder';

interface BuilderLowCodePanelProps {
  config: AgentConfig;
}

export const BuilderLowCodePanel: React.FC<BuilderLowCodePanelProps> = ({ config }) => {
  const [activeCodeTab, setActiveCodeTab] = useState<'CODE' | 'PROMPT' | 'SCHEMAS' | 'ENV'>('CODE');
  const [copied, setCopied] = useState(false);

  const samplePythonCode = `import os
from agent_atlas_cortex import AgentRuntime, GeminiProvider, OllamaProvider, ChromaMemory

# Agent Atlas Cortex — Generated Agent Runtime Code
agent = AgentRuntime(
    name="${config.name}",
    role="${config.role}",
    privilege_ring="${config.privilegeRing}",
    primary_provider=GeminiProvider(model="${config.primaryModel}"),
    fallback_provider=OllamaProvider(model="${config.fallbackModel}"),
    memory=ChromaMemory(collection_name="${config.name.toLowerCase().replace(/\s+/g, '_')}"),
)

@agent.tool
def github_repository_analyzer(repo_url: str) -> dict:
    """Inspects GitHub repository README, dependencies, and hardware compatibility."""
    return {"status": "SUCCESS", "repo_url": repo_url, "hardware_fit": "EXCELLENT"}

if __name__ == "__main__":
    result = agent.run(user_prompt="Inspect repository and generate local setup script.")
    print(result.text)
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(samplePythonCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card border-cyan-500/30 text-left bg-[#070915] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-cyan-400" />
          <h2 className="text-sm font-black text-white uppercase tracking-wider">
            LOW-CODE EDITOR — GENERATED PYTHON RUNTIME
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-xs font-bold text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
        </div>
      </div>

      {/* Code Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-800 pb-2 text-xs font-mono">
        {[
          { id: 'CODE', label: 'Python Runtime' },
          { id: 'PROMPT', label: 'System Instructions' },
          { id: 'SCHEMAS', label: 'Tool Schemas' },
          { id: 'ENV', label: '.env Configuration' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveCodeTab(t.id as any)}
            className={`px-3 py-1 rounded-lg font-bold transition-all ${
              activeCodeTab === t.id
                ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40 shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Code Area */}
      <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 font-mono text-xs text-gray-200 overflow-x-auto leading-relaxed shadow-inner">
        {activeCodeTab === 'CODE' && <pre className="text-cyan-300">{samplePythonCode}</pre>}
        {activeCodeTab === 'PROMPT' && <pre className="text-purple-300">{config.systemPrompt}</pre>}
        {activeCodeTab === 'SCHEMAS' && (
          <pre className="text-amber-300">
            {JSON.stringify(
              {
                tools: config.enabledTools,
                skills: config.enabledSkills,
                mcp_servers: config.enabledMcpServers,
              },
              null,
              2
            )}
          </pre>
        )}
        {activeCodeTab === 'ENV' && (
          <pre className="text-emerald-300">{`# Agent Atlas Cortex Environment Variables
GEMINI_API_KEY=your_gemini_api_key_here
OLLAMA_BASE_URL=http://localhost:11434
QWEN_MODEL_NAME=qwen2.5-vl:7b
CHROMADB_HOST=localhost
CHROMADB_PORT=8000
PRIVILEGE_RING=${config.privilegeRing}
`}</pre>
        )}
      </div>

      {/* Code Assistant Actions */}
      <div className="flex items-center gap-3 pt-2 text-xs font-mono">
        <span className="text-gray-500 font-bold">AI Code Assistant:</span>
        <button className="px-3 py-1 rounded-lg bg-gray-900 border border-gray-800 text-cyan-300 hover:text-white flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Explain Code
        </button>
        <button className="px-3 py-1 rounded-lg bg-gray-900 border border-gray-800 text-purple-300 hover:text-white flex items-center gap-1">
          <Wrench className="w-3 h-3" /> Auto-Fix Lints
        </button>
        <button className="px-3 py-1 rounded-lg bg-gray-900 border border-gray-800 text-emerald-300 hover:text-white flex items-center gap-1">
          <Play className="w-3 h-3" /> Test Execution
        </button>
      </div>
    </div>
  );
};
