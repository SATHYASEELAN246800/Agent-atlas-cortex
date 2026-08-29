import React, { useState, useEffect } from 'react';
import {
  Search,
  Star,
  Sparkles,
  Cpu,
  Terminal,
  ChevronDown,
  Plus,
  Bot,
  RefreshCw,
  Lock,
} from 'lucide-react';
import type { DiscoverResource } from '../../types/discover';
import { INITIAL_DISCOVER_RESOURCES } from '../../services/discoverCatalog';
import { rankResourcesWithAI, parseNaturalLanguageQuery } from '../../services/aiDiscoveryEngine';
import { detectExtendedHardware, evaluateResourceHardwareFit, runLocalBenchmark, type BenchmarkResult } from '../../services/hardwareEngine';
import { checkOllamaLiveStatus, getProviderConfig } from '../../services/aiRouter';

import { PreflightInstallModal } from '../discover/PreflightInstallModal';
import { ResourceDetailModal } from '../discover/ResourceDetailModal';
import { ResourceComparisonModal } from '../discover/ResourceComparisonModal';
import { AddResourceModal } from '../discover/AddResourceModal';
import { DiscoveryCopilotPanel } from '../discover/DiscoveryCopilotPanel';

interface DiscoverTabProps {
  onOpenSetupModal?: (p: any) => void;
  onRunTerminalCmd?: (cmd: string) => void;
}

export const DiscoverTab: React.FC<DiscoverTabProps> = ({ onRunTerminalCmd }) => {
  const [resources, setResources] = useState<DiscoverResource[]>(INITIAL_DISCOVER_RESOURCES);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [localOnlyFilter, setLocalOnlyFilter] = useState(false);

  // Hardware & Live Ollama State
  const [hw] = useState(detectExtendedHardware());
  const [showHwPanel, setShowHwPanel] = useState(false);
  const [benchmark, setBenchmark] = useState<BenchmarkResult | null>(null);
  const [isBenchmarking, setIsBenchmarking] = useState(false);
  const [ollamaStatus, setOllamaStatus] = useState<{ isOnline: boolean; models: string[] }>({ isOnline: false, models: [] });

  // Comparison & Selection State
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Modals & Panels State
  const [activeDetailResource, setActiveDetailResource] = useState<DiscoverResource | null>(null);
  const [activeInstallResource, setActiveInstallResource] = useState<DiscoverResource | null>(null);
  const [isAddResourceOpen, setIsAddResourceOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);

  // Poll live Ollama status
  useEffect(() => {
    checkOllamaLiveStatus().then((res) => {
      setOllamaStatus({ isOnline: res.isOnline, models: res.models });
    });
  }, []);

  // AI Intent Extraction
  const queryIntent = parseNaturalLanguageQuery(searchQuery);

  // Filtered & AI-Ranked Resources
  const rankedResources = rankResourcesWithAI(resources, searchQuery, activeCategory, localOnlyFilter);

  const categories = [
    'ALL',
    'AGENTS',
    'RAG',
    'VISION MODELS',
    'SKILLS',
    'MCP SERVERS',
    'SECURITY',
    'FRAMEWORKS',
    'DEEP RESEARCH',
    'VOICE AI',
    'LOCAL CLOUD',
    'DEVELOPER TOOLS',
  ];

  const handleRunBenchmark = async () => {
    setIsBenchmarking(true);
    const res = await runLocalBenchmark();
    setBenchmark(res);
    setIsBenchmarking(false);
  };

  const handleToggleCompare = (id: string) => {
    setSelectedForCompare((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : prev.length < 4 ? [...prev, id] : prev
    );
  };

  const handleAddCustomResource = (newRes: DiscoverResource) => {
    setResources((prev) => [newRes, ...prev]);
  };

  const providerConfig = getProviderConfig();

  return (
    <div className="flex h-full min-h-[calc(100vh-140px)] gap-4 text-left pb-12">
      {/* Main Discover Hub Workspace */}
      <div className="flex-1 space-y-6 overflow-y-auto pr-1">
        {/* Header Banner */}
        <div className="glass-card p-6 border-purple-500/30 flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden">
          <div className="space-y-1 z-10">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                AI ROUTE: {providerConfig.geminiApiKey ? 'Gemini API' : 'Ollama Local'}
              </span>
              {ollamaStatus.isOnline ? (
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-[10px] font-mono font-bold">
                  OLLAMA READY ({ollamaStatus.models.length} Models)
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded bg-gray-900 text-gray-400 border border-gray-800 text-[10px] font-mono">
                  OLLAMA STANDBY
                </span>
              )}
            </div>

            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-cyan-400" /> DISCOVER HUB — Agents &amp; Resources
            </h1>
            <p className="text-xs text-gray-400">
              Find, evaluate, install and run AI resources locally. Powered by AI Resource Intelligence &amp; Hardware Fit Analysis.
            </p>
          </div>

          {/* Right Header Quick Controls */}
          <div className="flex items-center gap-2 z-10 shrink-0">
            <button
              onClick={() => setShowHwPanel(!showHwPanel)}
              className="px-3 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>My Machine</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showHwPanel ? 'rotate-180' : ''}`} />
            </button>

            <button
              onClick={() => setIsAddResourceOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-gray-900 border border-purple-500/40 text-purple-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-cyan-400" />
              <span>+ Add Resource</span>
            </button>

            <button
              onClick={() => setIsCopilotOpen(!isCopilotOpen)}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-md flex items-center gap-1.5"
            >
              <Bot className="w-4 h-4" />
              <span>Copilot</span>
            </button>
          </div>
        </div>

        {/* Primary Natural Language AI Search Box */}
        <div className="glass-card p-4 border-purple-500/20 space-y-3">
          <div className="relative w-full">
            <Search className="w-5 h-5 text-purple-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search agents, projects, models, skills, MCP servers, tools... (e.g. 'Find me a local RAG agent that can run on my laptop')"
              className="w-full pl-12 pr-4 py-3 bg-gray-950 border border-gray-800 rounded-2xl text-xs text-white placeholder-gray-500 outline-none focus:border-purple-500/60 shadow-inner"
            />
          </div>

          {/* Natural Language Intent Bar */}
          {searchQuery.trim().length > 0 && (
            <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-[11px] text-purple-200 font-mono flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> {queryIntent.explanation}
              </span>
              <span className="text-cyan-400 font-bold">{rankedResources.length} Match(es) Found</span>
            </div>
          )}

          {/* Quick Intent Preset Chips */}
          <div className="flex items-center gap-2 overflow-x-auto text-[11px] font-semibold text-gray-400 pt-1">
            <span className="text-gray-500 shrink-0">Quick AI Searches:</span>
            {[
              'Find me a local RAG agent that can run on my laptop',
              'Find a vision agent for document analysis',
              'Find MCP servers for filesystem and GitHub',
              'Find projects that work with Ollama',
              'Show me beginner-friendly agent projects',
              'Find open-source deep research agents',
            ].map((preset, idx) => (
              <button
                key={idx}
                onClick={() => setSearchQuery(preset)}
                className="px-2.5 py-1 rounded-lg bg-gray-900 border border-gray-800 hover:border-cyan-500/40 hover:text-white whitespace-nowrap transition-colors"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Collapsible Hardware Intelligence Panel ("MY HARDWARE") */}
        {showHwPanel && (
          <div className="glass-card p-5 border-cyan-500/30 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-black text-white">
                <Cpu className="w-4 h-4 text-cyan-400" /> MY HARDWARE SPECIFICATIONS &amp; LOCAL RUNTIMES
              </div>
              <button
                onClick={handleRunBenchmark}
                disabled={isBenchmarking}
                className="px-3 py-1.5 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isBenchmarking ? 'animate-spin' : ''}`} />
                {isBenchmarking ? 'Running Benchmark...' : 'Benchmark Locally'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                <div className="text-gray-500 text-[10px]">CPU ENGINE</div>
                <div className="text-white font-bold">{hw.cpuCores} Cores</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                <div className="text-gray-500 text-[10px]">SYSTEM RAM</div>
                <div className="text-emerald-400 font-bold">{hw.totalRamGB}GB ({hw.availableRamGB}GB Free)</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                <div className="text-gray-500 text-[10px]">GPU / BACKEND</div>
                <div className="text-cyan-400 font-bold truncate">{hw.gpuName} ({hw.vramGB}GB VRAM)</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                <div className="text-gray-500 text-[10px]">OLLAMA RUNTIME</div>
                <div className="text-purple-300 font-bold">{ollamaStatus.isOnline ? 'ONLINE' : 'STANDBY'}</div>
              </div>
            </div>

            {benchmark && (
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center justify-between">
                <span>BENCHMARK RESULTS: {benchmark.tokensPerSec} tok/s | {benchmark.firstTokenLatencyMs}ms latency | RAM: {benchmark.ramUsagePercent}%</span>
                <span className="text-[10px] text-gray-400">{benchmark.benchmarkDate}</span>
              </div>
            )}
          </div>
        )}

        {/* Category Pills & Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                    : 'bg-gray-900 text-gray-400 border border-gray-800 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right Toggles & Multi-Select Comparison Toolbar */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setLocalOnlyFilter(!localOnlyFilter)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                localOnlyFilter
                  ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                  : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              <Lock className="w-3.5 h-3.5" /> 100% Local Only
            </button>

            {selectedForCompare.length > 0 && (
              <button
                onClick={() => setIsCompareOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 text-white font-extrabold text-xs shadow-md animate-bounce"
              >
                Compare ({selectedForCompare.length})
              </button>
            )}
          </div>
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rankedResources.map((item) => {
            const isSelected = selectedForCompare.includes(item.id);
            const compat = evaluateResourceHardwareFit(item, hw);

            return (
              <div
                key={item.id}
                className="glass-card p-5 space-y-4 border-purple-500/20 hover:border-purple-500/50 flex flex-col justify-between transition-all group relative"
              >
                {/* Checkbox for Compare */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleToggleCompare(item.id)}
                      className="w-4 h-4 rounded border-gray-700 bg-gray-900 text-purple-600 focus:ring-0 cursor-pointer"
                    />
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 text-[10px] font-bold">
                      {item.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-gray-900 text-gray-400 text-[10px] font-mono border border-gray-800">
                      {item.license}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                      style={{ backgroundColor: compat.badgeColor + '20', color: compat.badgeColor, border: `1px solid ${compat.badgeColor}40` }}
                    >
                      {compat.fitScore}% FIT ({compat.verdict})
                    </span>
                    <span className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {item.stars.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-1.5">
                  <h3
                    onClick={() => setActiveDetailResource(item)}
                    className="text-base font-bold text-white hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{item.description}</p>
                </div>

                {/* Tech Specs */}
                <div className="space-y-3 pt-3 border-t border-gray-800/60 font-mono text-[11px]">
                  <div className="flex items-center justify-between text-gray-400">
                    <span>Model: <strong className="text-cyan-400">{item.models[0] || 'Local LLM'}</strong></span>
                    <span>Runtime: <strong className="text-purple-300">{item.runtime}</strong></span>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveDetailResource(item)}
                        className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-xs text-gray-300 hover:text-white"
                      >
                        VIEW
                      </button>

                      <button
                        onClick={() => {
                          if (onRunTerminalCmd) onRunTerminalCmd(item.installationRecipe.runCommand);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                      >
                        <Terminal className="w-3 h-3" /> RUN
                      </button>
                    </div>

                    <button
                      onClick={() => setActiveInstallResource(item)}
                      className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-md hover:scale-105 transition-transform flex items-center gap-1.5 font-sans"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> 1-Click Setup Plan
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Discovery Copilot Panel */}
      <DiscoveryCopilotPanel
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        selectedResource={activeDetailResource}
      />

      {/* Global Modals */}
      <PreflightInstallModal
        resource={activeInstallResource}
        isOpen={!!activeInstallResource}
        onClose={() => setActiveInstallResource(null)}
        onRunTerminalCmd={(cmd) => {
          if (onRunTerminalCmd) onRunTerminalCmd(cmd);
        }}
      />

      <ResourceDetailModal
        resource={activeDetailResource}
        isOpen={!!activeDetailResource}
        onClose={() => setActiveDetailResource(null)}
        onOpenInstaller={(r) => {
          setActiveDetailResource(null);
          setActiveInstallResource(r);
        }}
        onRunTerminalCmd={(cmd) => {
          if (onRunTerminalCmd) onRunTerminalCmd(cmd);
        }}
      />

      <ResourceComparisonModal
        resources={resources.filter((r) => selectedForCompare.includes(r.id))}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onSelectResource={(r) => {
          setIsCompareOpen(false);
          setActiveDetailResource(r);
        }}
      />

      <AddResourceModal
        isOpen={isAddResourceOpen}
        onClose={() => setIsAddResourceOpen(false)}
        onAddResource={handleAddCustomResource}
      />
    </div>
  );
};
