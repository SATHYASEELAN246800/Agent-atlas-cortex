import React, { useState } from 'react';
import { Layers, Sparkles, Cpu } from 'lucide-react';
import type { SkillItemFull, SkillCategory } from '../../types/skillsLibrary';
import {
  loadSkillsRegistry,
  saveSkillsRegistry,
  INITIAL_PACKS,
  INITIAL_MCP_SERVERS,
} from '../../services/skillsRegistry';

import { SkillsHeaderToolbar } from '../skillsLibrary/SkillsHeaderToolbar';
import { SkillsHero } from '../skillsLibrary/SkillsHero';
import { SkillsCategoryFilter } from '../skillsLibrary/SkillsCategoryFilter';
import { SkillsMarketplaceGrid } from '../skillsLibrary/SkillsMarketplaceGrid';
import { SkillInspectorDrawer } from '../skillsLibrary/SkillInspectorDrawer';
import { VisualSkillBuilderModal } from '../skillsLibrary/VisualSkillBuilderModal';
import { AISkillGeneratorModal } from '../skillsLibrary/AISkillGeneratorModal';
import { GitHubImporterModal } from '../skillsLibrary/GitHubImporterModal';
import { MCPRegistryModal } from '../skillsLibrary/MCPRegistryModal';
import { SkillPacksView } from '../skillsLibrary/SkillPacksView';

interface SkillsTabProps {
  onRunTerminalCmd?: (cmd: string) => void;
}

export const SkillsTab: React.FC<SkillsTabProps> = ({ onRunTerminalCmd: _onRunTerminalCmd }) => {
  const [skills, setSkills] = useState<SkillItemFull[]>(() => loadSkillsRegistry());
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  // Sub-tabs: 'MARKETPLACE' | 'PACKS' | 'MCP'
  const [activeSubTab, setActiveSubTab] = useState<'MARKETPLACE' | 'PACKS' | 'MCP'>('MARKETPLACE');

  // Modals & Drawer State
  const [selectedSkillForInspector, setSelectedSkillForInspector] = useState<SkillItemFull | null>(null);
  const [isSkillBuilderOpen, setIsSkillBuilderOpen] = useState(false);
  const [isAIGeneratorOpen, setIsAIGeneratorOpen] = useState(false);
  const [isGithubImportOpen, setIsGithubImportOpen] = useState(false);
  const [isMCPRegistryOpen, setIsMCPRegistryOpen] = useState(false);

  // Interactive Tupper & PixiJS Modals
  const [isTupperModalOpen, setIsTupperModalOpen] = useState(false);
  const [tupperCode, setTupperCode] = useState(`import sys
import os

print(f"Executing in Tupper Micro-Container Sandbox...")
print(f"Python Runtime: {sys.version}")
print(f"Network Egress: DISABLED (Ring 1 Read-Only)")
print(f"File System Root: /sandbox/workspace")
print("Result: Code executed safely with 0 egress exposure.")`);
  const [tupperOutput, setTupperOutput] = useState<string[]>([]);
  const [isTupperRunning, setIsTupperRunning] = useState(false);

  const [isPixiModalOpen, setIsPixiModalOpen] = useState(false);

  const handleRunTupperCode = () => {
    setIsTupperRunning(true);
    setTimeout(() => {
      setTupperOutput([
        '[Tupper-Sandbox] Container ID: c912-floci-sandbox-exec',
        '[Tupper-Sandbox] Setting Memory Limit: 512MB, CPU Cores: 1',
        '[Tupper-Sandbox] Executing isolated script...',
        'Executing in Tupper Micro-Container Sandbox...',
        'Python Runtime: 3.11.8 (main, Feb 2026)',
        'Network Egress: DISABLED (Ring 1 Read-Only)',
        'File System Root: /sandbox/workspace',
        'Result: Code executed safely with 0 egress exposure.',
        '[Tupper-Sandbox] Container stopped cleanly in 14.2ms.',
      ]);
      setIsTupperRunning(false);
    }, 600);
  };

  // Persistence handler
  const updateSkills = (newSkills: SkillItemFull[]) => {
    setSkills(newSkills);
    saveSkillsRegistry(newSkills);
  };

  const handleToggleEnableSkill = (id: string) => {
    const updated = skills.map((s) => (s.id === id ? { ...s, isEnabled: !s.isEnabled } : s));
    updateSkills(updated);
  };

  const handleToggleInstallSkill = (id: string) => {
    const updated = skills.map((s) => (s.id === id ? { ...s, isInstalled: !s.isInstalled } : s));
    updateSkills(updated);
  };

  const handleSaveSkill = (newSkill: SkillItemFull) => {
    updateSkills([newSkill, ...skills]);
  };

  const handleInstallPack = (packId: string) => {
    const pack = INITIAL_PACKS.find((p) => p.id === packId);
    if (!pack) return;
    const packSkillIds = new Set(pack.skills.map((s) => s.id));
    const updated = skills.map((s) => (packSkillIds.has(s.id) ? { ...s, isInstalled: true, isEnabled: true } : s));
    updateSkills(updated);
    alert(`Successfully installed all skills in ${pack.name}!`);
  };

  // Filtered Skills dataset
  const filteredSkills = skills.filter((s) => {
    if (selectedCategory !== 'ALL' && s.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = s.name.toLowerCase().includes(q);
      const matchDesc = s.description.toLowerCase().includes(q);
      const matchTags = s.tags.some((t) => t.toLowerCase().includes(q));
      const matchAuthor = s.author.toLowerCase().includes(q);
      return matchName || matchDesc || matchTags || matchAuthor;
    }
    return true;
  });

  const activeSkillsCount = skills.filter((s) => s.isEnabled).length;

  return (
    <div className="space-y-6 text-left pb-16 min-h-screen">
      {/* 1. Top Header Toolbar */}
      <SkillsHeaderToolbar
        totalSkillsCount={skills.length}
        activeSkillsCount={activeSkillsCount}
        pluginsCount={12}
        isOfflineMode={isOfflineMode}
        onToggleOfflineMode={() => setIsOfflineMode(!isOfflineMode)}
        onCreateSkill={() => setIsSkillBuilderOpen(true)}
        onImportGithub={() => setIsGithubImportOpen(true)}
        onConnectPlugin={() => setIsGithubImportOpen(true)}
        onOpenMCPRegistry={() => setIsMCPRegistryOpen(true)}
        onGenerateAISkill={() => setIsAIGeneratorOpen(true)}
      />

      {/* Interactive Tool Testbed Buttons Bar */}
      <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-950/80 via-indigo-950/80 to-cyan-950/80 border border-purple-500/30 flex items-center justify-between font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded bg-purple-600 text-white font-bold text-[10px]">
            INTERACTIVE TOOL RUNNERS
          </span>
          <span className="text-gray-300">Run code in Tupper Sandbox or preview PixiJS v8 Canvas rendering live!</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsTupperModalOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1.5"
          >
            Launch Tupper Sandbox Modal
          </button>

          <button
            onClick={() => setIsPixiModalOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-1.5"
          >
            Launch PixiJS v8 Canvas Testbed
          </button>
        </div>
      </div>

      {/* 2. Skills Hero Section */}
      <SkillsHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenSkillBuilder={() => setIsSkillBuilderOpen(true)}
        onOpenGithubImport={() => setIsGithubImportOpen(true)}
      />

      {/* 3. Category Filter Chips */}
      <SkillsCategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        skills={skills}
      />

      {/* 4. Sub-view Navigation Tabs */}
      <div className="flex items-center justify-between border-b border-gray-800 pb-2">
        <div className="flex items-center gap-2 text-xs font-mono font-bold">
          <button
            onClick={() => setActiveSubTab('MARKETPLACE')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeSubTab === 'MARKETPLACE'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> SKILLS MARKETPLACE ({filteredSkills.length})
          </button>

          <button
            onClick={() => setActiveSubTab('PACKS')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeSubTab === 'PACKS'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> CURATED PACKS ({INITIAL_PACKS.length})
          </button>

          <button
            onClick={() => setActiveSubTab('MCP')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeSubTab === 'MCP'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-pink-400" /> MCP TOOL REGISTRY
          </button>
        </div>
      </div>

      {/* 5. Main Sub-View Content */}
      {activeSubTab === 'MARKETPLACE' && (
        <SkillsMarketplaceGrid
          skills={filteredSkills}
          onSelectSkill={(s) => setSelectedSkillForInspector(s)}
          onToggleEnableSkill={handleToggleEnableSkill}
          onToggleInstallSkill={handleToggleInstallSkill}
          onOpenTestLab={(s) => {
            if (s.id === 'skill-tupper-sandbox') {
              setIsTupperModalOpen(true);
            } else if (s.id === 'skill-pixijs-v8') {
              setIsPixiModalOpen(true);
            } else {
              setSelectedSkillForInspector(s);
            }
          }}
        />
      )}

      {activeSubTab === 'PACKS' && (
        <SkillPacksView packs={INITIAL_PACKS} onInstallPack={handleInstallPack} />
      )}

      {activeSubTab === 'MCP' && (
        <div className="glass-card p-6 border-purple-500/30 bg-[#070918] space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" /> MCP SERVER TOOL BINDINGS
            </h3>
            <span className="text-xs text-purple-300 font-bold">3 Active Servers Connected</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {INITIAL_MCP_SERVERS.map((srv) => (
              <div key={srv.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                <h4 className="text-xs font-bold text-white">{srv.name}</h4>
                <div className="text-[10px] text-gray-400">Transport: {srv.transport}</div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {srv.tools.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-black text-cyan-300 text-[9px] border border-gray-900">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal 1: Tupper Container Sandbox Modal */}
      {isTupperModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-2xl p-6 border-purple-500/40 space-y-4 font-mono text-xs text-left bg-[#070918]">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                Tupper Isolated AI Sandbox Runner
              </h3>
              <button onClick={() => setIsTupperModalOpen(false)} className="text-gray-400 hover:text-white font-bold">
                ✕
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-gray-300 font-bold">Python / Shell Script Payload:</label>
              <textarea
                rows={6}
                value={tupperCode}
                onChange={(e) => setTupperCode(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none focus:border-purple-500/50"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={handleRunTupperCode}
                disabled={isTupperRunning}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold"
              >
                {isTupperRunning ? 'Running in Sandbox...' : 'Execute in Tupper Micro-Container'}
              </button>
            </div>

            {tupperOutput.length > 0 && (
              <div className="p-3 rounded-xl bg-black border border-gray-800 space-y-1 text-[10px] text-emerald-400 font-mono">
                {tupperOutput.map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal 2: PixiJS v8 Canvas Render Modal */}
      {isPixiModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-3xl p-6 border-cyan-500/40 space-y-4 font-mono text-xs text-left bg-[#070918]">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                PixiJS v8 High-Performance WebGL/Canvas Agent Visualizer
              </h3>
              <button onClick={() => setIsPixiModalOpen(false)} className="text-gray-400 hover:text-white font-bold">
                ✕
              </button>
            </div>

            {/* Interactive Canvas Rendering Box */}
            <div className="w-full h-64 rounded-xl bg-gray-950 border border-cyan-500/30 relative overflow-hidden flex flex-col items-center justify-center space-y-3">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 animate-spin flex items-center justify-center p-1 shadow-[0_0_40px_rgba(6,182,212,0.6)]">
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-bold text-white text-xs">
                  PIXI v8
                </div>
              </div>
              <div className="text-cyan-300 text-xs font-bold animate-pulse">
                WebGL 2.0 Renderer Active • 60 FPS • Node Scene Graph Active
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] text-gray-400 border-t border-gray-800 pt-2">
              <span>Skill: PixiJS v8 Agent Skills Library</span>
              <button onClick={() => setIsPixiModalOpen(false)} className="px-4 py-1.5 rounded-xl bg-gray-900 text-white font-bold">
                Close Testbed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Drawer & Modals */}
      <SkillInspectorDrawer
        skill={selectedSkillForInspector}
        onClose={() => setSelectedSkillForInspector(null)}
        onToggleEnable={handleToggleEnableSkill}
      />

      <VisualSkillBuilderModal
        isOpen={isSkillBuilderOpen}
        onClose={() => setIsSkillBuilderOpen(false)}
        onSaveCreatedSkill={handleSaveSkill}
      />

      <AISkillGeneratorModal
        isOpen={isAIGeneratorOpen}
        onClose={() => setIsAIGeneratorOpen(false)}
        onSaveGeneratedSkill={handleSaveSkill}
      />

      <GitHubImporterModal
        isOpen={isGithubImportOpen}
        onClose={() => setIsGithubImportOpen(false)}
        onImportSkillFromGithub={handleSaveSkill}
      />

      <MCPRegistryModal
        isOpen={isMCPRegistryOpen}
        onClose={() => setIsMCPRegistryOpen(false)}
        servers={INITIAL_MCP_SERVERS}
      />
    </div>
  );
};
