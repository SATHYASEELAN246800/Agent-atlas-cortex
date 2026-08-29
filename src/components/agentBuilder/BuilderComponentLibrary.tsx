import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  Play,
  Cpu,
  Eye,
  GitFork,
  Brain,
  FileText,
  GitBranch,
  Repeat,
  ShieldCheck,
  Globe,
  Monitor,
  Code,
  Folder,
  Database,
  HardDrive,
  Layers,
  Server,
  Zap,
  UserCheck,
  CheckCircle2,
  Terminal,
  Clock,
  Webhook,
  MessageSquare,
} from 'lucide-react';
import type { ComponentItem, ComponentCategory } from '../../types/agentBuilder';
import { BUILDER_COMPONENT_LIBRARY } from '../../services/builderComponents';

interface BuilderComponentLibraryProps {
  onAddNodeToCanvas: (item: ComponentItem) => void;
}

const CATEGORY_TABS: { id: ComponentCategory; label: string }[] = [
  { id: 'START', label: 'START' },
  { id: 'AI', label: 'AI' },
  { id: 'LOGIC', label: 'LOGIC' },
  { id: 'TOOLS', label: 'TOOLS' },
  { id: 'DATA', label: 'DATA' },
  { id: 'MEMORY', label: 'MEMORY' },
  { id: 'RAG', label: 'RAG' },
  { id: 'MCP', label: 'MCP' },
  { id: 'SKILLS', label: 'SKILLS' },
  { id: 'CODE', label: 'CODE' },
  { id: 'HUMAN', label: 'HUMAN' },
  { id: 'SECURITY', label: 'SECURITY' },
  { id: 'TESTING', label: 'TESTING' },
  { id: 'OUTPUT', label: 'OUTPUT' },
];

export const BuilderComponentLibrary: React.FC<BuilderComponentLibraryProps> = ({ onAddNodeToCanvas }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ComponentCategory | 'ALL'>('ALL');

  const filteredComponents = BUILDER_COMPONENT_LIBRARY.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Play': return <Play className="w-3.5 h-3.5" />;
      case 'Terminal': return <Terminal className="w-3.5 h-3.5" />;
      case 'MessageSquare': return <MessageSquare className="w-3.5 h-3.5" />;
      case 'Clock': return <Clock className="w-3.5 h-3.5" />;
      case 'Webhook': return <Webhook className="w-3.5 h-3.5" />;
      case 'Sparkles': return <Sparkles className="w-3.5 h-3.5" />;
      case 'Cpu': return <Cpu className="w-3.5 h-3.5" />;
      case 'Eye': return <Eye className="w-3.5 h-3.5" />;
      case 'GitFork': return <GitFork className="w-3.5 h-3.5" />;
      case 'Brain': return <Brain className="w-3.5 h-3.5" />;
      case 'FileText': return <FileText className="w-3.5 h-3.5" />;
      case 'GitBranch': return <GitBranch className="w-3.5 h-3.5" />;
      case 'Repeat': return <Repeat className="w-3.5 h-3.5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-3.5 h-3.5" />;
      case 'Globe': return <Globe className="w-3.5 h-3.5" />;
      case 'Monitor': return <Monitor className="w-3.5 h-3.5" />;
      case 'Code': return <Code className="w-3.5 h-3.5" />;
      case 'Folder': return <Folder className="w-3.5 h-3.5" />;
      case 'Database': return <Database className="w-3.5 h-3.5" />;
      case 'HardDrive': return <HardDrive className="w-3.5 h-3.5" />;
      case 'Layers': return <Layers className="w-3.5 h-3.5" />;
      case 'Server': return <Server className="w-3.5 h-3.5" />;
      case 'Zap': return <Zap className="w-3.5 h-3.5" />;
      case 'UserCheck': return <UserCheck className="w-3.5 h-3.5" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-3.5 h-3.5" />;
      default: return <Sparkles className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="glass-card p-4 space-y-3 border-purple-500/20 text-left flex flex-col h-full bg-[#070915]/90">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-purple-400" /> AGENT COMPONENTS
        </h2>
        <span className="text-[10px] text-gray-400 font-mono">14 CATEGORIES</span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-2.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search blocks, tools, skills..."
          className="w-full pl-9 pr-3 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white placeholder-gray-500 outline-none focus:border-purple-500/50 font-mono"
        />
      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[10px] font-bold font-mono scrollbar-none">
        <button
          onClick={() => setSelectedCategory('ALL')}
          className={`px-2 py-0.5 rounded-lg whitespace-nowrap transition-colors ${
            selectedCategory === 'ALL'
              ? 'bg-purple-600 text-white'
              : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-800'
          }`}
        >
          ALL
        </button>
        {CATEGORY_TABS.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-2 py-0.5 rounded-lg whitespace-nowrap transition-colors ${
              selectedCategory === cat.id
                ? 'bg-purple-600 text-white'
                : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Components List */}
      <div className="space-y-2 overflow-y-auto pr-1 flex-1 max-h-[580px]">
        {filteredComponents.map((item) => (
          <div
            key={item.id}
            onClick={() => onAddNodeToCanvas(item)}
            className="p-2.5 rounded-xl bg-gray-950/80 border border-gray-800 hover:border-cyan-500/50 hover:bg-gray-900/90 cursor-pointer transition-all group flex items-start justify-between gap-2"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-200 group-hover:text-cyan-300">
                <span className={`p-1 rounded-lg bg-gradient-to-tr ${item.gradient} text-white shadow-sm`}>
                  {renderIcon(item.iconName)}
                </span>
                {item.name}
              </div>
              <p className="text-[10px] text-gray-400 leading-tight pl-6">{item.description}</p>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-gray-900 text-gray-400 border border-gray-800 font-mono shrink-0">
              + Add
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
