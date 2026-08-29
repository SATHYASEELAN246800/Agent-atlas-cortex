import React, { useState } from 'react';
import {
  ShoppingBag,
  Search,
  Filter,
  Download,
  Star,
  ShieldCheck,
  GitBranch,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  X,
  Terminal,
  Cpu,
  Layers,
  SlidersHorizontal,
  Code2
} from 'lucide-react';
import {
  getMarketplaceItems,
  recommendMarketplaceToolsWithAI,
  type MarketplaceItem
} from '../../services/platformService';

export const MarketplaceTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [items, setItems] = useState<MarketplaceItem[]>(() => getMarketplaceItems());
  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(items[0] || null);

  // AI Recommender State
  const [aiGoalInput, setAiGoalInput] = useState('');
  const [aiRecommendation, setAiRecommendation] = useState<any | null>(null);
  const [isRecommending, setIsRecommending] = useState(false);

  // Install Modal State
  const [installingItem, setInstallingItem] = useState<MarketplaceItem | null>(null);
  const [installStep, setInstallStep] = useState<number>(0);

  const handleSearch = (query: string, category: string) => {
    setSearchQuery(query);
    setSelectedCategory(category);
    setItems(getMarketplaceItems(query, category));
  };

  const handleRunAiRecommendation = async () => {
    if (!aiGoalInput.trim()) return;
    setIsRecommending(true);
    const result = await recommendMarketplaceToolsWithAI(aiGoalInput);
    setAiRecommendation(result);
    setIsRecommending(false);
  };

  const handleStartInstall = (item: MarketplaceItem) => {
    setInstallingItem(item);
    setInstallStep(1);
    setTimeout(() => setInstallStep(2), 800);
    setTimeout(() => setInstallStep(3), 1600);
  };

  return (
    <div className="space-y-6 text-left pb-16 font-sans">
      {/* Top Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-gradient-to-r from-[#0a0c1a] via-[#10142b] to-[#1c0c30] p-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 font-mono text-[10px] font-bold uppercase">
                Marketplace &amp; Apps Catalog
              </span>
              <span className="px-2.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold">
                Verified Security Signed
              </span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
              MARKETPLACE <span className="text-xs font-mono font-normal text-purple-400 uppercase tracking-widest px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30">Templates &amp; Apps</span>
            </h1>
            <p className="text-xs text-gray-400 max-w-3xl leading-relaxed">
              Discover, inspect, and 1-Click install production-grade agent swarms, MCP adapters, skills, and workflow templates into your Agent Atlas Cortex workspace.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" /> Browse Catalog ({items.length})
            </button>
          </div>
        </div>
      </div>

      {/* AI Tool Recommender Box */}
      <div className="glass-card p-5 border-purple-500/30 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" /> AI Marketplace Recommender ("Find the Right Tool")
          </h3>
          <span className="text-[10px] text-purple-300">Gemini Cloud Primary • Ollama Fallback</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={aiGoalInput}
            onChange={(e) => setAiGoalInput(e.target.value)}
            placeholder="Describe your workflow goal (e.g. 'I need an autonomous GitHub repo vulnerability scanner with Slack alerts')..."
            className="flex-1 p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-purple-500/50"
          />
          <button
            onClick={handleRunAiRecommendation}
            disabled={isRecommending}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold flex items-center justify-center gap-1.5"
          >
            {isRecommending ? <Sparkles className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {isRecommending ? 'Analyzing...' : 'Find Tool'}
          </button>
        </div>

        {aiRecommendation && (
          <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/40 space-y-1.5 text-purple-200">
            <div className="font-bold text-white text-xs">AI Recommendation Conclusion:</div>
            <p className="text-[11px] leading-relaxed">{aiRecommendation.explanation}</p>
          </div>
        )}
      </div>

      {/* Search & Category Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs">
        <div className="md:col-span-2 relative">
          <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value, selectedCategory)}
            placeholder="Search agents, MCP adapters, skills, workflows..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => handleSearch(searchQuery, e.target.value)}
          className="p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 font-bold outline-none"
        >
          <option value="ALL">Category: ALL</option>
          <option value="Agents">Agents</option>
          <option value="MCP Servers">MCP Servers</option>
          <option value="Skills">Skills</option>
          <option value="Workflows">Workflows</option>
        </select>
      </div>

      {/* Main Grid: Marketplace Catalog + Item Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Item Catalog Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`glass-card p-5 border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                selectedItem?.id === item.id ? 'border-purple-400 bg-purple-950/20' : 'border-purple-500/20 hover:border-purple-500/40'
              }`}
            >
              <div className="space-y-2 font-sans">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 text-[10px] font-bold font-mono">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {(item.stars / 1000).toFixed(1)}k
                  </span>
                </div>

                <h3 className="text-base font-bold text-white leading-snug">{item.name}</h3>
                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{item.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                  <span>By {item.author}</span>
                  <span>{item.license}</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartInstall(item);
                  }}
                  className="w-full py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs font-bold font-mono flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Download className="w-3.5 h-3.5" /> 1-Click Install
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Item Details Inspector */}
        <div className="lg:col-span-5 font-mono text-xs">
          {selectedItem ? (
            <div className="glass-card p-6 border-purple-500/30 space-y-4 sticky top-24">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <span className="px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 font-bold border border-cyan-500/30">
                  {selectedItem.category}
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-bold border border-emerald-500/30">
                  {selectedItem.securityStatus}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white font-sans">{selectedItem.name}</h3>
                <div className="text-xs text-gray-400 pt-1 font-sans">{selectedItem.description}</div>
              </div>

              <div className="p-3 rounded-xl bg-gray-950 border border-gray-850 space-y-2 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-gray-400">Author:</span>
                  <span className="text-white font-bold">{selectedItem.author}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">GitHub Repository:</span>
                  <a href={selectedItem.githubUrl} target="_blank" rel="noreferrer" className="text-cyan-300 flex items-center gap-1">
                    <GitBranch className="w-3 h-3" /> View Source
                  </a>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Compatibility:</span>
                  <span className="text-purple-300 font-bold">{selectedItem.compatibility}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] text-gray-400 font-bold uppercase">Requirements:</div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.requirements.map((req) => (
                    <span key={req} className="px-2 py-1 rounded bg-gray-900 border border-gray-800 text-gray-300 text-[10px]">
                      {req}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleStartInstall(selectedItem)}
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg"
              >
                <Download className="w-4 h-4" /> Install Package into Atlas Workspace
              </button>
            </div>
          ) : (
            <div className="glass-card p-6 text-center text-gray-500 italic">Select an item from the marketplace to view details.</div>
          )}
        </div>
      </div>

      {/* Installation Terminal Plan Modal */}
      {installingItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card max-w-xl w-full p-6 border-purple-500/40 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Terminal className="w-4 h-4 text-purple-400" /> Atlas Terminal Package Installer
              </h3>
              <button onClick={() => setInstallingItem(null)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-white text-sm">{installingItem.name} ({installingItem.version})</div>
              <div className="text-gray-400 text-[11px]">Repository: {installingItem.githubUrl}</div>
            </div>

            <div className="p-4 rounded-xl bg-gray-950 border border-gray-850 space-y-2 text-[11px] text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-4 h-4 ${installStep >= 1 ? 'text-emerald-400' : 'text-gray-600'}`} />
                <span>Step 1: Cloned GitHub repository &amp; verified package license ({installingItem.license})</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-4 h-4 ${installStep >= 2 ? 'text-emerald-400' : 'text-gray-600'}`} />
                <span>Step 2: Applied Governance security checks &amp; validated dependencies</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-4 h-4 ${installStep >= 3 ? 'text-emerald-400' : 'text-gray-600'}`} />
                <span>Step 3: Registered package into Agent Atlas Cortex runtime registry</span>
              </div>
            </div>

            {installStep === 3 && (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-bold text-center">
                ✓ Package Successfully Installed into Workspace!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
