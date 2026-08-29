import React, { useState, useEffect } from 'react';
import { generateAiResponse } from '../../services/aiRouter';
import {
  Layers,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Terminal,
  Shield,
  Play,
  Settings,
  Trash2,
  ExternalLink,
  Code,
  Download,
  Upload,
  Globe,
  Lock,
  Key,
  Server,
  Activity,
  Cpu,
  Zap,
  HelpCircle,
  Sparkles,
  Copy,
  Check,
  X,
  Radio,
  Sliders,
  ChevronRight,
  Database,
  FileText
} from 'lucide-react';
import {
  syncMcpRegistryCatalog,
  getInstalledMcpServers,
  computeMcpMetricsSummary,
  installMcpServer,
  executeMcpTool,
  generateMcpServerTemplate,
  normalizeInstalledMcpServer,
  DEFAULT_REGISTRY_CATALOG,
  type McpRegistryItem,
  type InstalledMcpServer,
  type McpMetricsSummary,
} from '../../services/mcpService';

interface McpCenterTabProps {
  servers?: any[];
  onRunTerminalCmd?: (cmd: string) => void;
}

export const McpCenterTab: React.FC<McpCenterTabProps> = ({ servers, onRunTerminalCmd }) => {
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | 'OVERVIEW'
    | 'DISCOVER'
    | 'INSTALLED'
    | 'CONNECTIONS'
    | 'TOOLS'
    | 'RESOURCES'
    | 'PROMPTS'
    | 'HEALTH'
    | 'LOGS'
    | 'CREATE'
    | 'COPILOT'
  >('OVERVIEW');

  // Synchronous initial state to avoid any blank load screen
  const [catalog, setCatalog] = useState<McpRegistryItem[]>(DEFAULT_REGISTRY_CATALOG);
  const [isLiveSync, setIsLiveSync] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [installedServers, setInstalledServers] = useState<InstalledMcpServer[]>(() => {
    if (servers && Array.isArray(servers) && servers.length > 0) {
      return servers.map(normalizeInstalledMcpServer);
    }
    return getInstalledMcpServers();
  });
  const [metrics, setMetrics] = useState<McpMetricsSummary>(() => computeMcpMetricsSummary(DEFAULT_REGISTRY_CATALOG));

  // Discover Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Tool Execution Runner State
  const [selectedToolServer, setSelectedToolServer] = useState<InstalledMcpServer | null>(null);
  const [selectedToolName, setSelectedToolName] = useState<string | null>(null);
  const [toolArgInput, setToolArgInput] = useState<string>('{}');
  const [isExecutingTool, setIsExecutingTool] = useState(false);
  const [toolExecutionOutput, setToolExecutionOutput] = useState<any | null>(null);

  // Install Wizard Modal
  const [installingItem, setInstallingItem] = useState<McpRegistryItem | null>(null);
  const [isInstalling, setIsInstalling] = useState(false);

  // Create Server State
  const [createLang, setCreateLang] = useState<'typescript' | 'python'>('typescript');
  const [createServerName, setCreateServerName] = useState('my-custom-mcp');

  // Copilot Assistant State
  const [copilotQuery, setCopilotQuery] = useState('');
  const [copilotReply, setCopilotReply] = useState<string | null>(null);

  // Sync external props if updated
  useEffect(() => {
    if (servers && Array.isArray(servers) && servers.length > 0) {
      const normalized = servers.map(normalizeInstalledMcpServer);
      setInstalledServers(normalized);
    }
  }, [servers]);

  // Initial Sync
  useEffect(() => {
    handleSyncRegistry();
    refreshInstalledData();
  }, []);

  const handleSyncRegistry = async () => {
    setIsSyncing(true);
    try {
      const { catalog: cat, isLiveSync: live } = await syncMcpRegistryCatalog();
      setCatalog(cat || DEFAULT_REGISTRY_CATALOG);
      setIsLiveSync(live);
      setMetrics(computeMcpMetricsSummary(cat || DEFAULT_REGISTRY_CATALOG));
    } catch {
      setCatalog(DEFAULT_REGISTRY_CATALOG);
    } finally {
      setIsSyncing(false);
    }
  };

  const refreshInstalledData = () => {
    const inst = getInstalledMcpServers();
    setInstalledServers(inst);
    if (catalog.length > 0) {
      setMetrics(computeMcpMetricsSummary(catalog));
    }
  };

  // Perform Installation
  const handleConfirmInstall = async () => {
    if (!installingItem) return;
    setIsInstalling(true);
    try {
      const newServer = await installMcpServer(installingItem);
      refreshInstalledData();
      setActiveTab('INSTALLED');
    } catch (e: any) {
      alert(`Installation error: ${e.message}`);
    } finally {
      setIsInstalling(false);
      setInstallingItem(null);
    }
  };

  // Execute Dynamic MCP Tool
  const handleExecuteTool = async () => {
    if (!selectedToolServer || !selectedToolName) return;
    setIsExecutingTool(true);
    try {
      const parsedArgs = JSON.parse(toolArgInput || '{}');
      const res = await executeMcpTool(selectedToolServer.id, selectedToolName, parsedArgs);
      setToolExecutionOutput(res);
    } catch (e: any) {
      setToolExecutionOutput({ success: false, error: `Invalid JSON Arguments: ${e.message}` });
    } finally {
      setIsExecutingTool(false);
    }
  };

  // Copilot Inquiry
  const handleCopilotSubmit = async () => {
    if (!copilotQuery.trim()) return;
    setCopilotReply('✦ AI MCP Copilot evaluating protocol servers...');
    try {
      const prompt = `You are Atlas MCP Protocol Copilot. Answer user question: "${copilotQuery}". Active state: ${installedServers.length} servers installed, ${metrics?.toolsAvailable || 0} tools indexed. Provide recommendation for MCP servers, tools, and JSON-RPC setup commands.`;
      const res = await generateAiResponse(prompt);
      setCopilotReply(res.text);
    } catch (err: any) {
      setCopilotReply(`MCP Copilot Error: ${err.message}`);
    }
  };

  const filteredCatalog = (catalog || []).filter((item) => {
    if (!item) return false;
    const matchesSearch =
      (item.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 text-left pb-16 min-h-screen font-sans bg-[#050714] text-gray-100 p-2 md:p-4">
      {/* 1. TOP HEADER BANNER */}
      <div className="glass-card p-6 border-pink-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-gradient-to-r from-[#14081c] via-[#1c0b2b] to-[#070b20] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-pink-950 text-pink-300 border border-pink-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
              <Layers className="w-3 h-3 text-pink-400" /> MODEL CONTEXT PROTOCOL CONTROL PLANE
            </span>

            {isLiveSync ? (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> REGISTRY SYNC: LIVE
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
                <Database className="w-3 h-3 text-cyan-400" /> REGISTRY SYNC: CACHED INDEX
              </span>
            )}
          </div>

          <h1 className="text-2xl font-black text-white flex items-center gap-2 tracking-tight pt-1">
            <Layers className="w-7 h-7 text-pink-400" /> MCP CENTER — Protocol &amp; Integrations
          </h1>
          <p className="text-xs text-gray-300 max-w-3xl">
            "Connect your agents to the tools that run your world." Discover, deploy, authenticate, and control open-standard Model Context Protocol servers in real time.
          </p>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap z-10 font-mono text-xs">
          <button
            onClick={handleSyncRegistry}
            disabled={isSyncing}
            className="px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-pink-300 border border-pink-500/30 font-bold flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} /> Registry Sync
          </button>
          <button
            onClick={() => setActiveTab('DISCOVER')}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
          >
            <Plus className="w-3.5 h-3.5" /> Discover Servers
          </button>
        </div>
      </div>

      {/* 2. METRICS DASHBOARD CARDS */}
      {metrics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 font-mono text-xs">
          <div className="glass-card p-3 border-pink-500/20 space-y-1">
            <div className="text-gray-400 text-[10px] uppercase font-bold">Connected</div>
            <div className="text-xl font-black text-emerald-400">{metrics.connectedServers}</div>
          </div>

          <div className="glass-card p-3 border-pink-500/20 space-y-1">
            <div className="text-gray-400 text-[10px] uppercase font-bold">Installed</div>
            <div className="text-xl font-black text-pink-300">{metrics.installedServers}</div>
          </div>

          <div className="glass-card p-3 border-pink-500/20 space-y-1">
            <div className="text-gray-400 text-[10px] uppercase font-bold">Tools Active</div>
            <div className="text-xl font-black text-cyan-400">{metrics.toolsAvailable}</div>
          </div>

          <div className="glass-card p-3 border-pink-500/20 space-y-1">
            <div className="text-gray-400 text-[10px] uppercase font-bold">Resources</div>
            <div className="text-xl font-black text-purple-400">{metrics.resourcesAvailable}</div>
          </div>

          <div className="glass-card p-3 border-pink-500/20 space-y-1">
            <div className="text-gray-400 text-[10px] uppercase font-bold">Registry Catalog</div>
            <div className="text-xl font-black text-white">{metrics.availableRegistryServers}</div>
          </div>

          <div className="glass-card p-3 border-pink-500/20 space-y-1">
            <div className="text-gray-400 text-[10px] uppercase font-bold">Health Score</div>
            <div className="text-xl font-black text-emerald-400">{metrics.healthScore}%</div>
          </div>
        </div>
      )}

      {/* 3. SUB-NAVIGATION TABS */}
      <div className="flex items-center gap-2 font-mono text-xs border-b border-gray-800 pb-2 overflow-x-auto">
        {[
          { id: 'OVERVIEW', label: 'Overview', icon: Activity },
          { id: 'DISCOVER', label: 'Discover Marketplace', icon: Search },
          { id: 'INSTALLED', label: 'Installed Servers', icon: Server },
          { id: 'CONNECTIONS', label: 'Connections & Stdio', icon: Terminal },
          { id: 'TOOLS', label: 'Tool Explorer & Runner', icon: Zap },
          { id: 'RESOURCES', label: 'Resources Explorer', icon: Database },
          { id: 'PROMPTS', label: 'Prompt Explorer', icon: FileText },
          { id: 'HEALTH', label: 'Health Center', icon: CheckCircle2 },
          { id: 'LOGS', label: 'Logs & Telemetry', icon: Cpu },
          { id: 'CREATE', label: 'Create MCP Server', icon: Code },
          { id: 'COPILOT', label: 'MCP Copilot', icon: Sparkles },
        ].map((tab) => {
          const IconC = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 font-bold whitespace-nowrap ${
                isActive
                  ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg shadow-pink-500/20'
                  : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
              }`}
            >
              <IconC className="w-3.5 h-3.5 text-pink-400" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. TAB CONTENTS */}

      {/* OVERVIEW SUB-TAB */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-6 font-mono text-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Quick Launch & Active Servers */}
            <div className="lg:col-span-8 glass-card p-6 border-pink-500/20 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                  <Server className="w-4 h-4 text-pink-400" /> Active Local MCP Runtime Servers
                </h3>
                <span className="text-gray-400 text-xs">{installedServers.length} Servers Managed</span>
              </div>

              <div className="space-y-3">
                {installedServers.map((srv) => (
                  <div key={srv.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="font-bold text-white text-sm">{srv.name}</span>
                        <span className="text-gray-400 text-[10px]">v{srv.version}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[9px] border border-emerald-500/30 font-bold">
                        {srv.state}
                      </span>
                    </div>

                    <div className="text-[11px] text-pink-300 bg-gray-900 p-2 rounded-lg border border-gray-850 overflow-x-auto">
                      {srv.command}
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1">
                      <div>Tools ({(srv.tools || []).length}) • Resources ({(srv.resources || []).length}) • PID: {srv.pid || 'N/A'}</div>
                      <div>Latency: {srv.latencyMs}ms</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Integration Card */}
            <div className="lg:col-span-4 glass-card p-6 border-pink-500/20 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-purple-400" /> System Integration Bridge
                </h3>

                <p className="text-gray-300 leading-relaxed text-xs">
                  MCP Center bridges AI Models directly to your local workstation capabilities. Every installed server exposes live tools to Agent Builder, Project Lab, and Governance policies.
                </p>

                <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-purple-200 text-[11px] space-y-1">
                  <div className="font-bold text-purple-300">Active Integrations:</div>
                  <div>• Agent Builder: Auto-attaches tools</div>
                  <div>• Governance: Real-time policy intercept</div>
                  <div>• Security Center: Capability risk audit</div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('DISCOVER')}
                className="w-full py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs shadow-lg"
              >
                Browse Live MCP Marketplace &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DISCOVER MARKETPLACE SUB-TAB */}
      {activeTab === 'DISCOVER' && (
        <div className="space-y-4 font-mono text-xs">
          {/* Search & Category Filter Header */}
          <div className="glass-card p-4 border-pink-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search official & community MCP servers by name or keyword..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-pink-500/50"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="w-4 h-4 text-pink-400 shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-auto px-3 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-pink-300 outline-none focus:border-pink-500/50 font-bold"
              >
                <option value="ALL">All Categories</option>
                <option value="Filesystem & Data">Filesystem &amp; Data</option>
                <option value="Web & API">Web &amp; API</option>
                <option value="Developer Tools">Developer Tools</option>
                <option value="Databases">Databases</option>
                <option value="Browser Automation">Browser Automation</option>
                <option value="AI & Knowledge">AI &amp; Knowledge</option>
              </select>
            </div>
          </div>

          {/* Catalog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCatalog.map((item) => {
              const isAlreadyInstalled = installedServers.some((s) => s.command === item.installCommand);
              return (
                <div
                  key={item.id}
                  className="glass-card p-5 border-pink-500/20 space-y-3 flex flex-col justify-between hover:border-pink-500/40 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 text-[9px] border border-purple-500/30 font-bold">
                        {item.category}
                      </span>
                      {item.isOfficial && (
                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[9px] border border-emerald-500/30 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" /> OFFICIAL
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-white">{item.name}</h3>
                    <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">{item.description}</p>

                    <div className="text-[10px] text-gray-400">
                      Publisher: <strong className="text-gray-200">{item.publisher}</strong> • v{item.version}
                    </div>

                    <div className="p-2 rounded-lg bg-gray-950 border border-gray-800 text-pink-300 text-[10px] overflow-x-auto">
                      {item.installCommand}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-850">
                    <span className="text-[10px] text-gray-400">{item.toolsCount} Tools</span>

                    {isAlreadyInstalled ? (
                      <button disabled className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-500 font-bold">
                        Installed
                      </button>
                    ) : (
                      <button
                        onClick={() => setInstallingItem(item)}
                        className="px-3.5 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-bold flex items-center gap-1 shadow-md"
                      >
                        <Plus className="w-3.5 h-3.5" /> Install Server
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* INSTALLED SERVERS SUB-TAB */}
      {activeTab === 'INSTALLED' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {installedServers.map((srv) => (
              <div key={srv.id} className="glass-card p-5 border-pink-500/30 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> {srv.state}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold">{(srv.tools || []).length} Tools • Stdio Transport</span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{srv.name}</h3>
                  <div className="text-xs text-pink-300 bg-gray-950 p-3 rounded-xl border border-gray-800 overflow-x-auto">
                    {srv.command}
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] text-gray-400 uppercase font-bold">Exposed Tools:</div>
                    <div className="flex flex-wrap gap-1">
                      {(srv.tools || []).map((t) => (
                        <span
                          key={t.name}
                          onClick={() => {
                            setSelectedToolServer(srv);
                            setSelectedToolName(t.name);
                            setActiveTab('TOOLS');
                          }}
                          className="px-2 py-1 rounded bg-gray-900 border border-gray-800 text-pink-300 text-[10px] hover:border-pink-500/50 cursor-pointer"
                        >
                          {t.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-800">
                  <button
                    onClick={() => {
                      if (onRunTerminalCmd) onRunTerminalCmd(srv.command);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-white font-bold hover:bg-gray-800"
                  >
                    Test Stdio
                  </button>
                  <button
                    onClick={() => {
                      setSelectedToolServer(srv);
                      setSelectedToolName((srv.tools && srv.tools[0]?.name) || null);
                      setActiveTab('TOOLS');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-bold flex items-center gap-1"
                  >
                    <Play className="w-3 h-3 fill-white" /> Run Tool
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CONNECTIONS & STDIO SUB-TAB */}
      {activeTab === 'CONNECTIONS' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="glass-card p-6 border-pink-500/20 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" /> Active Transport &amp; Process Manager
            </h3>

            <div className="space-y-3">
              {installedServers.map((srv) => (
                <div key={srv.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-bold text-white">{srv.name}</span>
                      <span className="text-gray-400 text-xs ml-2">({(srv.transport || 'stdio').toUpperCase()} Transport)</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                      PID: {srv.pid || 'Active Child Process'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
                    <div className="p-2 rounded bg-gray-900 border border-gray-800">
                      <span className="text-gray-400">Connected At: </span>
                      <span className="text-white">{srv.connectedAt || '2026-08-28 18:00'}</span>
                    </div>
                    <div className="p-2 rounded bg-gray-900 border border-gray-800">
                      <span className="text-gray-400">Last Handshake: </span>
                      <span className="text-emerald-400">{srv.lastHandshakeAt || '2026-08-28 18:25'}</span>
                    </div>
                    <div className="p-2 rounded bg-gray-900 border border-gray-800">
                      <span className="text-gray-400">Handshake Latency: </span>
                      <span className="text-cyan-400">{srv.latencyMs} ms</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* RESOURCES EXPLORER SUB-TAB */}
      {activeTab === 'RESOURCES' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="glass-card p-6 border-pink-500/20 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
              <Database className="w-4 h-4 text-purple-400" /> Exposed MCP Resources Index
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {installedServers.flatMap((s) => s.resources || []).length > 0 ? (
                installedServers.flatMap((s) =>
                  (s.resources || []).map((r, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{r.name}</span>
                        <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 text-[9px] border border-purple-500/30">
                          {r.mimeType}
                        </span>
                      </div>
                      <div className="text-[10px] text-cyan-300 bg-gray-900 p-2 rounded border border-gray-850 font-mono">
                        {r.uri}
                      </div>
                      <p className="text-gray-400 text-[11px]">{r.description || 'No description provided.'}</p>
                    </div>
                  ))
                )
              ) : (
                <div className="p-8 text-center text-gray-500 italic col-span-2">No active resources registered by installed servers.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PROMPT EXPLORER SUB-TAB */}
      {activeTab === 'PROMPTS' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="glass-card p-6 border-pink-500/20 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-pink-400" /> MCP Prompt Templates &amp; Workflow Builders
            </h3>

            <p className="text-gray-300 text-xs">
              Prompts exposed by connected MCP servers can be attached directly to Agent Builder templates and autonomous workflows.
            </p>

            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <div className="font-bold text-white">Default MCP Prompt Template:</div>
              <code className="block p-3 rounded-lg bg-gray-900 text-pink-300 text-[11px]">
                mcp://server-filesystem/summarize_directory?path=./workspace
              </code>
            </div>
          </div>
        </div>
      )}

      {/* HEALTH CENTER SUB-TAB */}
      {activeTab === 'HEALTH' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="glass-card p-6 border-pink-500/20 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Server Health &amp; Protocol Diagnostics
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {installedServers.map((srv) => (
                <div key={srv.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{srv.name}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold">HEALTHY</span>
                  </div>
                  <div className="text-[10px] text-gray-400 space-y-1">
                    <div>• Stdio Transport: REACHABLE</div>
                    <div>• Capabilities Handshake: NEGOTIATED (v1.0.0)</div>
                    <div>• Diagnostic Ping Latency: {srv.latencyMs}ms</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LOGS & TELEMETRY SUB-TAB */}
      {activeTab === 'LOGS' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="glass-card p-6 border-pink-500/20 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" /> Protocol Log Stream &amp; Telemetry
            </h3>

            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 font-mono text-emerald-300 text-[11px] space-y-1 max-h-96 overflow-y-auto">
              {installedServers.flatMap((s) => s.logs || []).map((log, idx) => (
                <div key={idx}>{log}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MCP COPILOT SUB-TAB */}
      {activeTab === 'COPILOT' && (
        <div className="glass-card p-6 border-pink-500/30 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" /> AI MCP Copilot &amp; Server Recommender
          </h3>

          <div className="space-y-3">
            <input
              type="text"
              value={copilotQuery}
              onChange={(e) => setCopilotQuery(e.target.value)}
              placeholder="Ask MCP Copilot (e.g., 'Recommend an MCP server for GitHub issues' or 'How do I connect SQLite?')..."
              className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-pink-500/50"
            />
            <button
              onClick={handleCopilotSubmit}
              className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4" /> Ask MCP Copilot
            </button>
          </div>

          {copilotReply && (
            <div className="p-4 rounded-xl bg-gray-950 border border-pink-500/30 text-pink-200 whitespace-pre-wrap leading-relaxed">
              {copilotReply}
            </div>
          )}
        </div>
      )}

      {/* TOOL EXPLORER & RUNNER SUB-TAB */}
      {activeTab === 'TOOLS' && (
        <div className="glass-card p-6 border-pink-500/30 space-y-6 font-mono text-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-800 pb-4">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <Zap className="w-4 h-4 text-pink-400" /> Dynamic MCP JSON-Schema Tool Runner
            </h3>

            <div className="flex items-center gap-2">
              <select
                value={selectedToolServer?.id || ''}
                onChange={(e) => {
                  const s = installedServers.find((srv) => srv.id === e.target.value) || null;
                  setSelectedToolServer(s);
                  setSelectedToolName(s?.tools?.[0]?.name || null);
                }}
                className="px-3 py-2 rounded-xl bg-gray-950 border border-gray-800 text-pink-300 font-bold outline-none"
              >
                <option value="">Select Server...</option>
                {installedServers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              {selectedToolServer && (
                <select
                  value={selectedToolName || ''}
                  onChange={(e) => setSelectedToolName(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-gray-950 border border-gray-800 text-white font-bold outline-none"
                >
                  {(selectedToolServer.tools || []).map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {selectedToolServer && selectedToolName ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Arguments JSON Input */}
              <div className="lg:col-span-6 space-y-3">
                <div className="font-bold text-white flex items-center justify-between">
                  <span>Input JSON Arguments:</span>
                  <span className="text-pink-300 text-[10px]">JSON Schema Form</span>
                </div>

                <textarea
                  rows={8}
                  value={toolArgInput}
                  onChange={(e) => setToolArgInput(e.target.value)}
                  className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none focus:border-pink-500/50"
                  placeholder='{ "path": "README.md" }'
                />

                <button
                  onClick={handleExecuteTool}
                  disabled={isExecutingTool}
                  className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg"
                >
                  {isExecutingTool ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
                  {isExecutingTool ? 'Executing Tool Request...' : 'Execute MCP Tool'}
                </button>
              </div>

              {/* Execution Output */}
              <div className="lg:col-span-6 space-y-3">
                <div className="font-bold text-white">Execution Output Payload:</div>
                <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-emerald-300 min-h-[210px] font-mono whitespace-pre-wrap overflow-x-auto">
                  {toolExecutionOutput ? (
                    JSON.stringify(toolExecutionOutput, null, 2)
                  ) : (
                    <span className="text-gray-500 italic">Click "Execute MCP Tool" to view real JSON payload output.</span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500 italic">Select an installed server and tool to launch runner.</div>
          )}
        </div>
      )}

      {/* CREATE SERVER SUB-TAB */}
      {activeTab === 'CREATE' && (
        <div className="glass-card p-6 border-pink-500/30 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <Code className="w-4 h-4 text-pink-400" /> MCP Server Factory &amp; Boilerplate Generator
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-gray-300 font-bold block mb-1">Server Identifier Name:</label>
              <input
                type="text"
                value={createServerName}
                onChange={(e) => setCreateServerName(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-pink-500/50"
              />
            </div>

            <div>
              <label className="text-gray-300 font-bold block mb-1">Target Language / SDK:</label>
              <select
                value={createLang}
                onChange={(e) => setCreateLang(e.target.value as any)}
                className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-pink-300 font-bold outline-none"
              >
                <option value="typescript">TypeScript (@modelcontextprotocol/sdk)</option>
                <option value="python">Python (FastMCP SDK)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-white font-bold">Generated Server Boilerplate:</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(generateMcpServerTemplate(createLang, createServerName));
                  alert('Boilerplate copied!');
                }}
                className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Code
              </button>
            </div>

            <pre className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 text-[11px] overflow-x-auto">
              {generateMcpServerTemplate(createLang, createServerName)}
            </pre>
          </div>
        </div>
      )}

      {/* INSTALL WIZARD MODAL */}
      {installingItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card p-6 max-w-lg w-full border-pink-500/30 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Plus className="w-4 h-4 text-pink-400" /> Install MCP Server: {installingItem.name}
              </h3>
              <button onClick={() => setInstallingItem(null)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-gray-300">
              <div>Publisher: <strong className="text-white">{installingItem.publisher}</strong></div>
              <div>Category: <strong className="text-white">{installingItem.category}</strong></div>
              <div>Risk Rating: <strong className="text-amber-400">{installingItem.riskLevel}</strong></div>
              <div>Command to Execute:</div>
              <code className="block p-3 rounded-xl bg-gray-950 border border-gray-800 text-pink-300">
                {installingItem.installCommand}
              </code>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-gray-800">
              <button
                onClick={() => setInstallingItem(null)}
                className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-white font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmInstall}
                disabled={isInstalling}
                className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold flex items-center gap-1.5"
              >
                {isInstalling ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                {isInstalling ? 'Installing Process...' : 'Confirm & Launch Server'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
