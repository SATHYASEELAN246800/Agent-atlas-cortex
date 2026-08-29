import React, { useState, useEffect } from 'react';
import { Search, Rocket, Cpu, Layers, Shield, Database, Terminal, FileText, ArrowRight } from 'lucide-react';
import type { ActiveTab } from '../../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: ActiveTab) => void;
  onRunCommand?: (cmd: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onSelectTab }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickActions = [
    { title: 'Create New AI Agent', category: 'Agent Builder', icon: Rocket, tab: 'builder' as ActiveTab },
    { title: 'Install Qwen2.5-VL Vision Model', category: 'Local Models', icon: Cpu, tab: 'models' as ActiveTab },
    { title: 'Check Hardware Compatibility & Benchmarks', category: 'Hardware Check', icon: Cpu, tab: 'hardware' as ActiveTab },
    { title: 'Run Security Scan & Red Teaming', category: 'Security Center', icon: Shield, tab: 'security' as ActiveTab },
    { title: 'Open Integrated Command Center / Terminal', category: 'Terminal', icon: Terminal, tab: 'dashboard' as ActiveTab },
    { title: 'Connect MCP Filesystem Server', category: 'MCP Center', icon: Layers, tab: 'mcp' as ActiveTab },
    { title: 'Ingest PDF / Document into RAG Vector Base', category: 'Data Hub', icon: Database, tab: 'data' as ActiveTab },
    { title: 'Browse 93+ Open Source AI Projects', category: 'Project Lab', icon: FileText, tab: 'projects' as ActiveTab },
  ];

  const filtered = quickActions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200">
      <div className="bg-[#0b0f19] border border-purple-500/30 rounded-2xl max-w-2xl w-full shadow-[0_0_50px_rgba(168,85,247,0.25)] overflow-hidden text-left">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-gray-800/80 bg-[#070a12]">
          <Search className="w-5 h-5 text-purple-400 mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search agents, projects, docs, tools, terminal commands... (Ctrl+K)"
            className="w-full bg-transparent text-sm text-white placeholder-gray-500 outline-none font-medium"
          />
          <kbd className="px-2 py-1 rounded bg-gray-800 text-[10px] font-mono text-gray-400 border border-gray-700 ml-2">
            ESC
          </kbd>
        </div>

        {/* Action List */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y divide-gray-800/40">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-gray-400">
              No matching resources or actions found for "{query}".
            </div>
          ) : (
            filtered.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    onSelectTab(item.tab);
                    onClose();
                  }}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-950/40 hover:border-purple-500/30 border border-transparent cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-purple-400 group-hover:text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-100 group-hover:text-white">{item.title}</div>
                      <div className="text-xs text-gray-500">{item.category}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gray-900 text-gray-400 border border-gray-800 group-hover:border-purple-500/40 group-hover:text-purple-300">
                      JUMP
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-purple-400 transition-colors" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 border-t border-gray-800/80 bg-[#070a12] flex items-center justify-between text-[11px] text-gray-500">
          <div>AgentDock Global Command Router</div>
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
          </div>
        </div>
      </div>
    </div>
  );
};
