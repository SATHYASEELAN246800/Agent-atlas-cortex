import React from 'react';
import { Search, Sparkles, Code, Cpu, ArrowRight } from 'lucide-react';

interface SkillsHeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenSkillBuilder: () => void;
  onOpenGithubImport: () => void;
}

export const SkillsHero: React.FC<SkillsHeroProps> = ({
  searchQuery,
  onSearchChange,
  onOpenSkillBuilder,
  onOpenGithubImport,
}) => {
  return (
    <div className="relative glass-card p-6 md:p-8 border-purple-500/30 bg-gradient-to-r from-[#070918] via-[#0b0c26] to-[#080718] overflow-hidden text-left space-y-6">
      {/* Background Subtle Capability Glow Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-500/30 text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AGENT CAPABILITY ORCHESTRATOR
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            SKILLS LIBRARY — Give Your Agents Superpowers
          </h1>
          <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-mono">
            Discover, build, configure, test, and run AI skills, local tools, MCP servers, and GitHub repository plugins from one local command center.
          </p>
        </div>

        {/* Hero Actions */}
        <div className="flex flex-wrap gap-3 text-xs font-mono z-10 shrink-0">
          <button
            onClick={onOpenSkillBuilder}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold flex items-center gap-2 shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all"
          >
            <Code className="w-4 h-4" /> Visual Skill Builder <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onOpenGithubImport}
            className="px-5 py-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:border-purple-500/40 text-gray-200 hover:text-white font-bold flex items-center gap-2 transition-all"
          >
            <Cpu className="w-4 h-4 text-purple-400" /> Import from GitHub
          </button>
        </div>
      </div>

      {/* Hero Global Intelligent Search Bar */}
      <div className="relative z-10">
        <div className="relative max-w-3xl">
          <Search className="w-5 h-5 text-purple-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search skills, tools, plugins, MCP servers, repositories (e.g. 'PDF OCR', 'Microsoft AutoGen', '93 Projects')..."
            className="w-full pl-12 pr-24 py-3 bg-gray-950/90 border border-purple-500/40 rounded-2xl text-xs md:text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all font-mono"
          />
          <kbd className="absolute right-4 top-3 px-2.5 py-1 rounded bg-gray-900 text-[10px] font-mono text-cyan-300 border border-gray-800">
            Ctrl + K
          </kbd>
        </div>
      </div>
    </div>
  );
};
