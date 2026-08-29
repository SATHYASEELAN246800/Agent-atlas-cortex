import React from 'react';
import { Layers, Sparkles, X } from 'lucide-react';

interface BuilderTemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (templateName: string) => void;
}

export const TEMPLATE_CATALOG = [
  {
    category: 'BEGINNER',
    templates: [
      { name: 'Basic Chatbot', desc: 'Simple conversational agent with session memory' },
      { name: 'Document Q&A', desc: 'Parses local PDF and answers questions' },
      { name: 'OCR Vision Assistant', desc: 'Uses Qwen2.5-VL local vision to inspect images' },
    ],
  },
  {
    category: 'INTERMEDIATE',
    templates: [
      { name: 'Open Source Research Agent', desc: 'GitHub repository analyzer with hardware fit' },
      { name: 'RAG Assistant', desc: 'Docs -> Chunk -> Embed -> ChromaDB retrieval' },
      { name: 'PDF Researcher', desc: 'Extracts tabular tables and citations from PDFs' },
    ],
  },
  {
    category: 'ADVANCED',
    templates: [
      { name: 'CrewAI Multi-Agent', desc: 'Role-playing multi-agent team workflow' },
      { name: 'MCP Coding Agent', desc: 'Model Context Protocol tool-connected assistant' },
      { name: 'Deep Research Agent', desc: 'Multi-step web search and synthesis planner' },
    ],
  },
  {
    category: 'PRODUCTION',
    templates: [
      { name: 'Governance-Aware Agent', desc: 'Enforces Ring 1 permissions & AI Infra Guard' },
      { name: 'Local-First Agent', desc: '100% offline Ollama inference with zero cloud dependency' },
      { name: 'Multi-Model Agent', desc: 'Auto-routes between Gemini Cloud and Local Ollama' },
    ],
  },
];

export const BuilderTemplatesModal: React.FC<BuilderTemplatesModalProps> = ({
  isOpen,
  onClose,
  onSelectTemplate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-3xl w-full p-6 border-purple-500/30 space-y-5 text-left bg-[#070915] max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div>
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" /> AGENT BUILDER PRESET TEMPLATES
            </h2>
            <p className="text-xs text-gray-400">
              Select a pre-configured agent template inspired by top open-source architectures.
            </p>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg bg-gray-900 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {TEMPLATE_CATALOG.map((cat) => (
            <div key={cat.category} className="space-y-3">
              <span className="px-2.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 text-[10px] font-mono font-bold">
                {cat.category}
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {cat.templates.map((tpl) => (
                  <div
                    key={tpl.name}
                    onClick={() => {
                      onSelectTemplate(tpl.name);
                      onClose();
                    }}
                    className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 hover:border-cyan-500/50 cursor-pointer transition-all hover:scale-105 group space-y-1"
                  >
                    <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-purple-400" /> {tpl.name}
                    </h4>
                    <p className="text-[11px] text-gray-400">{tpl.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
