import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  Brain,
  X,
} from 'lucide-react';
import type { MemoryItem, MemoryCategory, ImportanceLevel } from '../../types/memoryHub';
import { performRAGSearch } from '../../services/memoryEngine';

interface MemorySearchAndRAGProps {
  memories: MemoryItem[];
  selectedCategory: MemoryCategory | 'ALL';
  onChangeCategory: (cat: MemoryCategory | 'ALL') => void;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  selectedImportance: ImportanceLevel | 'ALL';
  onChangeImportance: (imp: ImportanceLevel | 'ALL') => void;
  pinnedOnly: boolean;
  onTogglePinnedOnly: () => void;
  onSelectMemory: (m: MemoryItem) => void;
}

const MEMORY_CATEGORIES: { id: MemoryCategory; label: string; gradient: string }[] = [
  { id: 'EPISODIC', label: 'Episodic', gradient: 'from-purple-600 to-pink-600' },
  { id: 'SEMANTIC', label: 'Semantic', gradient: 'from-blue-600 to-cyan-500' },
  { id: 'PROCEDURAL', label: 'Procedural', gradient: 'from-amber-600 to-orange-500' },
  { id: 'WORKING', label: 'Working', gradient: 'from-teal-600 to-cyan-600' },
  { id: 'CONVERSATIONAL', label: 'Conversational', gradient: 'from-blue-500 to-indigo-600' },
  { id: 'PROJECT', label: 'Project', gradient: 'from-emerald-600 to-teal-500' },
  { id: 'AGENT', label: 'Agent', gradient: 'from-indigo-600 to-purple-600' },
  { id: 'USER_PREFERENCES', label: 'User Prefs', gradient: 'from-emerald-500 to-cyan-500' },
  { id: 'DOCUMENT', label: 'Document', gradient: 'from-cyan-600 to-blue-600' },
  { id: 'KNOWLEDGE', label: 'Knowledge', gradient: 'from-purple-500 to-indigo-500' },
  { id: 'SKILL', label: 'Skill', gradient: 'from-pink-500 to-rose-500' },
  { id: 'DECISION', label: 'Decision', gradient: 'from-amber-500 to-yellow-500' },
  { id: 'TASK_WORKFLOW', label: 'Workflow', gradient: 'from-violet-600 to-cyan-500' },
  { id: 'TOOL_MCP', label: 'Tool/MCP', gradient: 'from-purple-600 to-blue-600' },
  { id: 'VISUAL', label: 'Visual', gradient: 'from-violet-600 to-fuchsia-600' },
  { id: 'SYSTEM_ENV', label: 'System/Env', gradient: 'from-red-600 to-orange-500' },
];

export const MemorySearchAndRAG: React.FC<MemorySearchAndRAGProps> = ({
  memories,
  selectedCategory,
  onChangeCategory,
  searchQuery,
  onChangeSearchQuery,
  selectedImportance,
  onChangeImportance,
  pinnedOnly,
  onTogglePinnedOnly,
  onSelectMemory,
}) => {
  const [ragInput, setRagInput] = useState('');
  const [ragResult, setRagResult] = useState<{ answer: string; sources: MemoryItem[] } | null>(null);
  const [isSearchingRAG, setIsSearchingRAG] = useState(false);

  const handleAskRAG = () => {
    if (!ragInput.trim()) return;
    setIsSearchingRAG(true);
    setTimeout(() => {
      const res = performRAGSearch(ragInput, memories);
      setRagResult(res);
      setIsSearchingRAG(false);
    }, 400);
  };

  return (
    <div className="glass-card p-4 border-purple-500/20 bg-[#070915] space-y-4 text-left">
      {/* 1. AI RAG Search Bar ("Ask your memory anything...") */}
      <div className="space-y-2">
        <div className="relative">
          <div className="absolute left-3 top-3 flex items-center gap-1 text-cyan-400">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <input
            type="text"
            value={ragInput}
            onChange={(e) => setRagInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskRAG()}
            placeholder="Ask your long-term memory anything (e.g. 'What did I decide about RAG pipeline?' or 'What Python version is required?')..."
            className="w-full pl-10 pr-28 py-2.5 bg-gray-950 border border-purple-500/40 rounded-xl text-xs text-white placeholder-gray-500 outline-none focus:border-cyan-400 font-mono shadow-[0_0_15px_rgba(168,85,247,0.15)]"
          />
          <button
            onClick={handleAskRAG}
            disabled={isSearchingRAG}
            className="absolute right-2 top-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-black text-xs hover:scale-105 transition-transform flex items-center gap-1"
          >
            {isSearchingRAG ? 'Retrieving...' : 'Ask AI'}
          </button>
        </div>

        {/* RAG Answer Display Card */}
        {ragResult && (
          <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/40 space-y-3 font-mono text-xs animate-in fade-in">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-cyan-300 flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-cyan-400" /> RAG Memory Synthesis Answer
              </span>
              <button
                onClick={() => setRagResult(null)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-gray-200 leading-relaxed whitespace-pre-line text-[11px]">
              {ragResult.answer}
            </p>

            <div className="pt-2 border-t border-purple-500/30 flex items-center justify-between text-[10px]">
              <span className="text-purple-300">Retrieved from {ragResult.sources.length} long-term memory sources</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {ragResult.sources.map((src) => (
                  <button
                    key={src.id}
                    onClick={() => onSelectMemory(src)}
                    className="px-2 py-0.5 rounded bg-gray-900 text-cyan-300 border border-gray-800 hover:border-cyan-400 font-mono text-[10px]"
                  >
                    🔍 {src.title.substring(0, 22)}...
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Standard Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-gray-800/80 pt-3">
        {/* Search Query Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearchQuery(e.target.value)}
            placeholder="Search titles, tags, content, or entity names..."
            className="w-full pl-9 pr-3 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white placeholder-gray-500 outline-none focus:border-purple-500/50 font-mono"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex items-center gap-2 text-xs font-mono w-full sm:w-auto">
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-gray-500 uppercase font-bold">Importance:</span>
            <select
              value={selectedImportance}
              onChange={(e) => onChangeImportance(e.target.value as any)}
              className="px-2.5 py-1 bg-gray-950 border border-gray-800 rounded-lg text-purple-300 font-bold outline-none"
            >
              <option value="ALL">All</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>

          <button
            onClick={onTogglePinnedOnly}
            className={`px-3 py-1 rounded-lg border font-bold transition-all text-[11px] ${
              pinnedOnly
                ? 'bg-amber-950 border-amber-500/50 text-amber-300'
                : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            ★ Pinned
          </button>
        </div>
      </div>

      {/* 3. 16 Memory Categories Slider */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[10px] font-mono font-bold scrollbar-none">
        <button
          onClick={() => onChangeCategory('ALL')}
          className={`px-3 py-1 rounded-lg whitespace-nowrap transition-colors ${
            selectedCategory === 'ALL'
              ? 'bg-purple-600 text-white shadow'
              : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
          }`}
        >
          ALL (16)
        </button>
        {MEMORY_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onChangeCategory(cat.id)}
            className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors ${
              selectedCategory === cat.id
                ? 'bg-purple-600 text-white shadow'
                : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};
