import React, { useState, useEffect } from 'react';
import {
  Layers,
  Network,
  Clock,
  Eye,
  Plus,
  Sparkles,
} from 'lucide-react';
import type { MemoryItem, MemoryCategory, ImportanceLevel, MemoryHealthState } from '../../types/memoryHub';
import { loadMemories, saveMemories, getMemoryHealth, redactSecrets } from '../../services/memoryEngine';
import { ProviderRegistry } from '../../services/providerRegistry';

import { MemoryHeaderToolbar } from '../memoryHub/MemoryHeaderToolbar';
import { MemoryOverviewMetrics } from '../memoryHub/MemoryOverviewMetrics';
import { MemorySearchAndRAG } from '../memoryHub/MemorySearchAndRAG';
import { MemoryListAndDetail } from '../memoryHub/MemoryListAndDetail';
import { MemoryVisualView } from '../memoryHub/MemoryVisualView';
import { MemoryKnowledgeGraph } from '../memoryHub/MemoryKnowledgeGraph';
import { MemoryTimelineView } from '../memoryHub/MemoryTimelineView';

import { MemoryConflictsModal } from '../memoryHub/MemoryConflictsModal';
import { MemoryOptimizeModal } from '../memoryHub/MemoryOptimizeModal';
import { MemoryImportExportModal } from '../memoryHub/MemoryImportExportModal';

interface MemoryHubTabProps {
  onRunTerminalCommand?: (cmd: string) => void;
  onNavigateToTab?: (tabId: string) => void;
}

export const MemoryHubTab: React.FC<MemoryHubTabProps> = ({ onRunTerminalCommand, onNavigateToTab }) => {
  const [memories, setMemories] = useState<MemoryItem[]>(() => loadMemories());
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState<MemoryCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedImportance, setSelectedImportance] = useState<ImportanceLevel | 'ALL'>('ALL');
  const [pinnedOnly, setPinnedOnly] = useState(false);

  // Sub-view tabs: 'LIST' | 'VISUAL' | 'GRAPH' | 'TIMELINE'
  const [activeSubTab, setActiveSubTab] = useState<'LIST' | 'VISUAL' | 'GRAPH' | 'TIMELINE'>('LIST');

  // Modals state
  const [isOptimizeOpen, setIsOptimizeOpen] = useState(false);
  const [isConflictsOpen, setIsConflictsOpen] = useState(false);
  const [importExportMode, setImportExportMode] = useState<'IMPORT' | 'EXPORT' | null>(null);

  // Quick Add state
  const [quickTitle, setQuickTitle] = useState('');
  const [quickContent, setQuickContent] = useState('');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  // AI Providers status
  const [providerStatus, setProviderStatus] = useState({
    geminiConnected: true,
    ollamaConnected: true,
    qwenAvailable: true,
  });

  useEffect(() => {
    ProviderRegistry.getStatus().then((st) => setProviderStatus(st));
  }, []);

  // Save changes to local persistence
  const updateMemories = (newMems: MemoryItem[]) => {
    setMemories(newMems);
    saveMemories(newMems);
  };

  const handleTogglePin = (id: string) => {
    const updated = memories.map((m) => (m.id === id ? { ...m, pinned: !m.pinned } : m));
    updateMemories(updated);
  };

  const handleDeleteMemory = (id: string) => {
    const updated = memories.filter((m) => m.id !== id);
    updateMemories(updated);
    if (selectedMemory?.id === id) {
      setSelectedMemory(null);
    }
  };

  const handleCreateMemory = () => {
    if (!quickContent.trim()) return;
    const { redactedText, foundSecrets } = redactSecrets(quickContent);

    const newItem: MemoryItem = {
      id: `mem-${Date.now()}`,
      title: quickTitle.trim() || 'User Manual Memory Entry',
      content: redactedText,
      type: 'USER_PREFERENCES',
      importance: 'HIGH',
      confidence: 0.98,
      confidenceLabel: 'HIGH',
      isInferred: false,
      source: 'User Manual Input',
      sourceType: 'User',
      tags: ['Manual', 'Preference', 'UserRule'],
      entities: [{ name: 'User Preference', category: 'Concept' }],
      relationships: [],
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      lastAccessedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'ACTIVE',
      pinned: false,
      redacted: foundSecrets,
    };

    updateMemories([newItem, ...memories]);
    setQuickTitle('');
    setQuickContent('');
    setIsQuickAddOpen(false);
  };

  const handleResolveConflict = (_keepId: string, removeId: string) => {
    handleDeleteMemory(removeId);
  };

  const handleApplyOptimization = () => {
    // Compress and clean up
    const updated = memories.map((m) => ({
      ...m,
      status: m.status === 'STALE' ? ('ARCHIVED' as const) : m.status,
    }));
    updateMemories(updated);
  };

  const handleImportMemories = (imported: MemoryItem[]) => {
    updateMemories([...imported, ...memories]);
  };

  // Filtered dataset
  const filteredMemories = memories.filter((m) => {
    if (selectedCategory !== 'ALL' && m.type !== selectedCategory) return false;
    if (selectedImportance !== 'ALL' && m.importance !== selectedImportance) return false;
    if (pinnedOnly && !m.pinned) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = m.title.toLowerCase().includes(q);
      const matchContent = m.content.toLowerCase().includes(q);
      const matchTags = m.tags.some((t) => t.toLowerCase().includes(q));
      const matchEntity = m.entities.some((e) => e.name.toLowerCase().includes(q));
      return matchTitle || matchContent || matchTags || matchEntity;
    }
    return true;
  });

  const healthState: MemoryHealthState = getMemoryHealth(memories);

  return (
    <div className="space-y-6 text-left pb-16 min-h-screen">
      {/* 1. Header Toolbar */}
      <MemoryHeaderToolbar
        onOpenSearch={() => setActiveSubTab('LIST')}
        onAIOrganize={() => setIsOptimizeOpen(true)}
        onOpenImport={() => setImportExportMode('IMPORT')}
        onOpenExport={() => setImportExportMode('EXPORT')}
        onOpenSettings={() => {
          if (onNavigateToTab) onNavigateToTab('settings');
        }}
        providerStatus={providerStatus}
      />

      {/* 2. Top Memory Metrics & Health */}
      <MemoryOverviewMetrics
        memories={memories}
        health={healthState}
        onOpenOptimize={() => setIsOptimizeOpen(true)}
      />

      {/* 3. Global AI RAG Search & Category Filter Slider */}
      <MemorySearchAndRAG
        memories={memories}
        selectedCategory={selectedCategory}
        onChangeCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        selectedImportance={selectedImportance}
        onChangeImportance={setSelectedImportance}
        pinnedOnly={pinnedOnly}
        onTogglePinnedOnly={() => setPinnedOnly(!pinnedOnly)}
        onSelectMemory={setSelectedMemory}
      />

      {/* 4. Sub-View Navigation Tabs */}
      <div className="flex items-center justify-between border-b border-gray-800 pb-2">
        <div className="flex items-center gap-2 text-xs font-mono font-bold">
          <button
            onClick={() => setActiveSubTab('LIST')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeSubTab === 'LIST'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> MEMORIES LIST ({filteredMemories.length})
          </button>

          <button
            onClick={() => setActiveSubTab('VISUAL')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeSubTab === 'VISUAL'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-purple-400" /> VISUAL MEMORY (Qwen2.5-VL)
          </button>

          <button
            onClick={() => setActiveSubTab('GRAPH')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeSubTab === 'GRAPH'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Network className="w-3.5 h-3.5 text-pink-400" /> KNOWLEDGE GRAPH
          </button>

          <button
            onClick={() => setActiveSubTab('TIMELINE')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeSubTab === 'TIMELINE'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-cyan-400" /> TIMELINE
          </button>
        </div>

        <button
          onClick={() => setIsQuickAddOpen(!isQuickAddOpen)}
          className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1 shrink-0"
        >
          <Plus className="w-4 h-4" /> Add Memory
        </button>
      </div>

      {/* Quick Add Form Drawer */}
      {isQuickAddOpen && (
        <div className="glass-card p-4 border-teal-500/30 bg-[#070915] space-y-3 font-mono text-xs animate-in fade-in">
          <div className="font-extrabold text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-teal-400" /> ADD NEW LONG-TERM MEMORY RULE
          </div>
          <input
            type="text"
            value={quickTitle}
            onChange={(e) => setQuickTitle(e.target.value)}
            placeholder="Memory Title (e.g. Always format SQL queries with uppercase keywords)..."
            className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-teal-400"
          />
          <textarea
            value={quickContent}
            onChange={(e) => setQuickContent(e.target.value)}
            placeholder="Memory Content details. API keys and passwords will be automatically redacted before storing..."
            rows={3}
            className="w-full p-3 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-teal-400"
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setIsQuickAddOpen(false)}
              className="px-4 py-1.5 rounded-lg bg-gray-900 text-gray-400 font-bold"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateMemory}
              className="px-5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold"
            >
              Save Memory
            </button>
          </div>
        </div>
      )}

      {/* 5. Main Sub-View Content */}
      {activeSubTab === 'LIST' && (
        <MemoryListAndDetail
          memories={filteredMemories}
          selectedMemory={selectedMemory}
          onSelectMemory={setSelectedMemory}
          onTogglePin={handleTogglePin}
          onDeleteMemory={handleDeleteMemory}
          onRunProceduralCmd={onRunTerminalCommand}
        />
      )}

      {activeSubTab === 'VISUAL' && (
        <MemoryVisualView
          memories={memories}
          onAddVisualMemory={(m) => updateMemories([m, ...memories])}
        />
      )}

      {activeSubTab === 'GRAPH' && (
        <MemoryKnowledgeGraph
          memories={memories}
          onSelectMemory={(m) => {
            setSelectedMemory(m);
            setActiveSubTab('LIST');
          }}
        />
      )}

      {activeSubTab === 'TIMELINE' && (
        <MemoryTimelineView
          memories={memories}
          onSelectMemory={(m) => {
            setSelectedMemory(m);
            setActiveSubTab('LIST');
          }}
        />
      )}

      {/* Modals */}
      <MemoryConflictsModal
        isOpen={isConflictsOpen}
        onClose={() => setIsConflictsOpen(false)}
        memories={memories}
        onResolveConflict={handleResolveConflict}
      />

      <MemoryOptimizeModal
        isOpen={isOptimizeOpen}
        onClose={() => setIsOptimizeOpen(false)}
        health={healthState}
        onApplyOptimization={handleApplyOptimization}
      />

      <MemoryImportExportModal
        isOpen={importExportMode !== null}
        mode={importExportMode || 'EXPORT'}
        onClose={() => setImportExportMode(null)}
        memories={memories}
        onImportMemories={handleImportMemories}
      />
    </div>
  );
};
