import React from 'react';
import {
  Search,
  Code,
  Globe,
  FileText,
  Eye,
  Database,
  Zap,
  Shield,
  Terminal,
  Layers,
  Cpu,
  Folder,
  BarChart,
  Boxes,
} from 'lucide-react';
import type { SkillCategory, SkillItemFull } from '../../types/skillsLibrary';

interface SkillsCategoryFilterProps {
  selectedCategory: SkillCategory | 'ALL';
  onSelectCategory: (cat: SkillCategory | 'ALL') => void;
  skills: SkillItemFull[];
}

export const CATEGORIES_LIST: Array<{ id: SkillCategory; label: string; icon: any }> = [
  { id: 'Research', label: 'Research', icon: Search },
  { id: 'Coding', label: 'Coding', icon: Code },
  { id: 'Web', label: 'Web & Scraping', icon: Globe },
  { id: 'Documents', label: 'Documents', icon: FileText },
  { id: 'Vision', label: 'Vision (Qwen-VL)', icon: Eye },
  { id: 'Data', label: 'Data Processing', icon: Database },
  { id: 'Automation', label: 'Automation Suite', icon: Zap },
  { id: 'Security', label: 'Security & RedTeam', icon: Shield },
  { id: 'DevOps', label: 'DevOps & Containers', icon: Terminal },
  { id: 'Database', label: 'Database & SQL', icon: Database },
  { id: 'RAG', label: 'RAG & Memory', icon: Layers },
  { id: 'MCP', label: 'MCP Protocol', icon: Cpu },
  { id: 'Browser', label: 'Browser Control', icon: Globe },
  { id: 'FileSystem', label: 'File System', icon: Folder },
  { id: 'Analytics', label: 'Analytics & Logs', icon: BarChart },
  { id: 'Custom', label: 'Custom User Skills', icon: Boxes },
];

export const SkillsCategoryFilter: React.FC<SkillsCategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  skills,
}) => {
  return (
    <div className="space-y-3 text-left">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-purple-400" /> BROWSE BY SKILL CATEGORY
        </h3>
        <button
          onClick={() => onSelectCategory('ALL')}
          className={`text-xs font-mono font-bold hover:underline ${
            selectedCategory === 'ALL' ? 'text-cyan-400' : 'text-gray-400'
          }`}
        >
          View All Categories ({skills.length} Skills)
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none text-xs font-mono">
        <button
          onClick={() => onSelectCategory('ALL')}
          className={`px-4 py-2.5 rounded-xl border shrink-0 transition-all font-bold ${
            selectedCategory === 'ALL'
              ? 'bg-purple-600 text-white border-cyan-400 shadow-lg shadow-purple-500/30'
              : 'bg-gray-950 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
          }`}
        >
          All Skills ({skills.length})
        </button>

        {CATEGORIES_LIST.map((cat) => {
          const Icon = cat.icon;
          const count = skills.filter((s) => s.category === cat.id).length;
          const activeCount = skills.filter((s) => s.category === cat.id && s.isEnabled).length;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl border shrink-0 transition-all text-left flex items-center gap-2.5 ${
                isSelected
                  ? 'bg-purple-950 text-white border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-gray-950/80 border-gray-800 text-gray-400 hover:text-white hover:border-purple-500/40'
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-purple-400'}`} />
              <div>
                <div className="font-bold text-xs leading-none">{cat.label}</div>
                <div className="text-[9px] text-gray-500 font-mono mt-0.5">
                  {count} Skills • <span className="text-emerald-400 font-bold">{activeCount} Active</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
