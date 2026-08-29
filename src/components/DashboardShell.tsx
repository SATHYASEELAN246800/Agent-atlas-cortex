import React, { useState } from 'react';
import {
  LayoutDashboard,
  Sparkles,
  Code,
  Layers,
  Brain,
  Cpu,
  Shield,
  ShieldCheck,
  Database,
  Zap,
  Activity,
  ShoppingBag,
  Users,
  Settings as SettingsIcon,
  Search,
  Bot,
  Terminal,
  Bell,
  CheckCircle2,
  Crown,
  Lock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { ActiveTab, AgentItem, ProjectItem, ModelItem, MemoryItem, SkillItem, SecurityThreat, McpServer, SystemLog, HardwareInfo } from '../types';
import { DashboardTab } from './tabs/DashboardTab';
import { DiscoverTab } from './tabs/DiscoverTab';
import { ProjectsTab } from './tabs/ProjectsTab';
import { AgentBuilderTab } from './tabs/AgentBuilderTab';
import { MemoryHubTab } from './tabs/MemoryHubTab';
import { SkillsTab } from './tabs/SkillsTab';
import { LocalModelsTab } from './tabs/LocalModelsTab';
import { HardwareTab } from './tabs/HardwareTab';
import { LocalCloudTab } from './tabs/LocalCloudTab';
import { GovernanceTab } from './tabs/GovernanceTab';
import { SecurityTab } from './tabs/SecurityTab';
import { ProvenanceTab } from './tabs/ProvenanceTab';
import { McpCenterTab } from './tabs/McpCenterTab';
import { DataHubTab } from './tabs/DataHubTab';
import { AutomationHubTab as AutomationTab } from './tabs/AutomationHubTab';
import { MonitoringTab } from './tabs/MonitoringTab';
import { MarketplaceTab } from './tabs/MarketplaceTab';
import { CommunityTab } from './tabs/CommunityTab';
import { SettingsTab } from './tabs/SettingsTab';
import { SystemStatusTab } from './tabs/SystemStatusTab';

import { CommandPalette } from './common/CommandPalette';
import { TerminalDrawer } from './common/TerminalDrawer';
import { AiAssistantDrawer } from './common/AiAssistantDrawer';
import { SetupPlanModal } from './common/SetupPlanModal';
import { ServerEnvironmentInspector } from './common/ServerEnvironmentInspector';
import { Server } from 'lucide-react';

import { INITIAL_AGENTS, INITIAL_PROJECTS, INITIAL_MODELS, INITIAL_SKILLS, INITIAL_MCP_SERVERS, INITIAL_LOGS, INITIAL_MEMORIES, INITIAL_THREATS } from '../services/dataStore';
import { detectHardware } from '../services/hardwareDetector';

interface DashboardShellProps {
  onBackToLanding: () => void;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({ onBackToLanding }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Global App States
  const [hardware] = useState<HardwareInfo>(detectHardware());
  const [agents, setAgents] = useState<AgentItem[]>(INITIAL_AGENTS);
  const [projects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [models, setModels] = useState<ModelItem[]>(INITIAL_MODELS);
  const [skills, setSkills] = useState<SkillItem[]>(INITIAL_SKILLS);
  const [mcpServers] = useState<McpServer[]>(INITIAL_MCP_SERVERS);
  const [logs] = useState<SystemLog[]>(INITIAL_LOGS);
  const [memories, setMemories] = useState<MemoryItem[]>(INITIAL_MEMORIES);
  const [threats] = useState<SecurityThreat[]>(INITIAL_THREATS);

  // Modals & Drawers State
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isServerInspectorOpen, setIsServerInspectorOpen] = useState(false);
  const [selectedSetupProject, setSelectedSetupProject] = useState<ProjectItem | null>(null);

  // Handlers
  const handleSaveAgent = (newAg: AgentItem) => setAgents((prev) => [newAg, ...prev]);
  const handleAddMemory = (mem: MemoryItem) => setMemories((prev) => [mem, ...prev]);
  const handleToggleSkill = (id: string) => {
    setSkills((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));
  };
  const handleInstallModel = (id: string) => {
    setModels((prev) => prev.map((m) => (m.id === id ? { ...m, status: 'installed' as const } : m)));
  };

  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'My Agent Lab', sub: 'Dashboard', icon: LayoutDashboard },
    { id: 'discover' as ActiveTab, label: 'Discover Hub', sub: 'Agents & Resources', icon: Sparkles },
    { id: 'projects' as ActiveTab, label: 'Project Lab', sub: 'Build & Customize', icon: Code },
    { id: 'builder' as ActiveTab, label: 'Agent Builder', sub: 'No-Code / Low-Code', icon: Layers },
    { id: 'memory' as ActiveTab, label: 'Memory Hub', sub: 'Long-Term Memory', icon: Brain },
    { id: 'skills' as ActiveTab, label: 'Skills Library', sub: 'Skills & Plugins', icon: Layers },
    { id: 'models' as ActiveTab, label: 'Local Models', sub: 'Run & Manage', icon: Cpu },
    { id: 'hardware' as ActiveTab, label: 'Hardware Check', sub: 'Compatibility & Bench', icon: Cpu },
    { id: 'sandbox' as ActiveTab, label: 'Local Cloud (Floci)', sub: 'Sandbox & Emulation', icon: Layers },
    { id: 'governance' as ActiveTab, label: 'Governance', sub: 'Policies & Controls', icon: Lock },
    { id: 'security' as ActiveTab, label: 'Security Center', sub: 'Scan & Red Team', icon: Shield },
    { id: 'provenance' as ActiveTab, label: 'Provenance Inspector', sub: 'Watermark & C2PA', icon: ShieldCheck },
    { id: 'mcp' as ActiveTab, label: 'MCP Center', sub: 'Protocol & Integrations', icon: Layers },
    { id: 'data' as ActiveTab, label: 'Data Hub', sub: 'Datasets & Connectors', icon: Database },
    { id: 'automation' as ActiveTab, label: 'Automation Hub', sub: 'Workflows & Schedules', icon: Zap },
    { id: 'monitoring' as ActiveTab, label: 'Monitoring', sub: 'Logs & Observability', icon: Activity },
    { id: 'marketplace' as ActiveTab, label: 'Marketplace', sub: 'Templates & Apps', icon: ShoppingBag },
    { id: 'community' as ActiveTab, label: 'Community', sub: 'Discussions & Help', icon: Users },
    { id: 'settings' as ActiveTab, label: 'Settings', sub: 'System & Preferences', icon: SettingsIcon },
    { id: 'status' as ActiveTab, label: 'System Status', sub: 'All Services Operational', icon: CheckCircle2 },
  ];

  return (
    <div className="relative min-h-screen cortex-dashboard-wallpaper text-gray-100 flex flex-col justify-between overflow-x-hidden font-sans">
      {/* Top Global Bar (Reference Image 3) */}
      <header className="h-16 border-b border-purple-500/20 bg-[#070912]/80 backdrop-blur-xl px-6 flex items-center justify-between z-30 sticky top-0">
        {/* Left Brand Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white"
          >
            {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          <div onClick={onBackToLanding} className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 via-pink-500 to-cyan-400 p-[1.5px] shadow-[0_0_15px_rgba(168,85,247,0.4)]">
              <div className="w-full h-full bg-[#090d1a] rounded-[6px] flex items-center justify-center text-cyan-400 font-extrabold text-xs">
                A
              </div>
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold tracking-wider text-white">AGENTDOCK</div>
              <div className="text-[9px] text-gray-400">LOCAL AI AGENT COMMAND CENTER</div>
            </div>
          </div>
        </div>

        {/* Global Search / Command Bar (Ctrl + K) */}
        <div
          onClick={() => setIsCommandPaletteOpen(true)}
          className="w-full max-w-md px-4 py-2 rounded-xl bg-gray-950/80 border border-gray-800 hover:border-purple-500/40 cursor-pointer flex items-center justify-between text-xs text-gray-400 transition-all group"
        >
          <div className="flex items-center gap-2.5">
            <Search className="w-4 h-4 text-purple-400 group-hover:text-cyan-400 transition-colors" />
            <span>Search agents, projects, docs, tools...</span>
          </div>
          <kbd className="px-2 py-0.5 rounded bg-gray-900 text-[10px] font-mono text-gray-400 border border-gray-800">
            Ctrl K
          </kbd>
        </div>

        {/* Top Right Controls */}
        <div className="flex items-center gap-4 text-xs font-semibold">
          {/* Local Mode Status Indicator */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>LOCAL MODE: All Systems Ready</span>
          </div>

          <button
            onClick={() => setIsServerInspectorOpen(true)}
            className="p-2 rounded-xl bg-purple-950/80 border border-purple-500/50 text-purple-300 hover:bg-purple-900 transition-all flex items-center gap-1.5"
            title="Inspect Server & Host Hardware Specs"
          >
            <Server className="w-4 h-4 text-cyan-400" />
            <span className="hidden md:inline text-xs font-bold">Server Specs</span>
          </button>

          <button
            onClick={() => setIsTerminalOpen(!isTerminalOpen)}
            className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-cyan-400 hover:border-cyan-500/50 hover:bg-gray-800 transition-all"
            title="Toggle Terminal"
          >
            <Terminal className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsAiAssistantOpen(!isAiAssistantOpen)}
            className="p-2 rounded-xl bg-purple-950/80 border border-purple-500/50 text-purple-300 hover:bg-purple-900 transition-all flex items-center gap-1.5"
            title="Toggle AI Assistant"
          >
            <Bot className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline text-xs font-bold">Assistant</span>
          </button>

          <button className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white">
            <Bell className="w-4 h-4" />
          </button>

          {/* User Profile Badge (Reference Image 3: AgentMaster Pro) */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-gray-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 p-[1.5px]">
              <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-bold text-white text-xs">
                AM
              </div>
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-bold text-white flex items-center gap-1">
                AgentMaster <Crown className="w-3 h-3 text-amber-400 fill-amber-400" />
              </div>
              <span className="px-1.5 py-0.2 rounded bg-purple-950 text-purple-300 text-[9px] font-bold border border-purple-500/40">
                PRO
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Central Content Layout (Left Sidebar + Tab View) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Persistent Navigation Sidebar (Reference Image 3 exact 20 items order) */}
        <aside
          className={`${
            isSidebarCollapsed ? 'w-16' : 'w-64'
          } border-r border-gray-800/80 bg-[#060810] flex flex-col justify-between p-3 transition-all duration-300 shrink-0 select-none z-20`}
        >
          {/* Nav Items List */}
          <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-160px)] pr-1">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`p-2.5 rounded-xl cursor-pointer flex items-center gap-3 transition-all group ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                      : 'hover:bg-gray-900/80 text-gray-400 hover:text-gray-200'
                  }`}
                >
                  <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-purple-400 group-hover:text-cyan-400'}`} />
                  {!isSidebarCollapsed && (
                    <div className="text-left truncate">
                      <div className={`text-xs ${isActive ? 'text-white font-extrabold' : 'font-semibold'}`}>
                        {item.label}
                      </div>
                      <div className={`text-[9px] ${isActive ? 'text-purple-200' : 'text-gray-500'}`}>
                        {item.sub}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Sidebar CTA: Unlock Pro Power (Reference Image 3) */}
          {!isSidebarCollapsed && (
            <div className="pt-3 border-t border-gray-800/80">
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-600 via-purple-600 to-pink-600 text-white text-left space-y-1.5 shadow-lg">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5 text-amber-300 fill-amber-300" /> Unlock Pro Power
                  </span>
                </div>
                <div className="text-[10px] text-purple-100 leading-tight">
                  More models, bigger limits, advanced security scanning.
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Center Main Tab View */}
        <main className="flex-1 overflow-y-auto p-6 luxury-animated-bg relative">
          {activeTab === 'dashboard' && (
            <DashboardTab
              onSelectTab={setActiveTab}
              agents={agents}
              projects={projects}
              models={models}
              logs={logs}
              hardware={hardware}
              onOpenSetupModal={(p) => setSelectedSetupProject(p)}
            />
          )}
          {activeTab === 'discover' && (
            <DiscoverTab
              onOpenSetupModal={(p) => setSelectedSetupProject(p)}
              onRunTerminalCmd={(_cmd) => {
                setIsTerminalOpen(true);
              }}
            />
          )}
          {activeTab === 'projects' && (
            <ProjectsTab
              projects={projects}
              onOpenSetupModal={(p) => setSelectedSetupProject(p)}
              onRunTerminalCmd={(_cmd) => {
                setIsTerminalOpen(true);
              }}
            />
          )}
          {activeTab === 'builder' && <AgentBuilderTab agents={agents} onSaveAgent={handleSaveAgent} />}
          {activeTab === 'memory' && (
            <MemoryHubTab
              onRunTerminalCommand={(_cmd) => setIsTerminalOpen(true)}
              onNavigateToTab={(t) => setActiveTab(t as ActiveTab)}
            />
          )}
          {activeTab === 'skills' && (
            <SkillsTab onRunTerminalCmd={(_cmd) => setIsTerminalOpen(true)} />
          )}
          {activeTab === 'models' && (
            <LocalModelsTab models={models} hardware={hardware} onInstallModel={handleInstallModel} />
          )}
          {activeTab === 'hardware' && <HardwareTab hardware={hardware} />}
          {activeTab === 'sandbox' && (
            <LocalCloudTab
              onRunTerminalCmd={() => {
                setIsTerminalOpen(true);
              }}
            />
          )}
          {activeTab === 'governance' && <GovernanceTab />}
          {activeTab === 'security' && <SecurityTab threats={threats} />}
          {activeTab === 'provenance' && <ProvenanceTab />}
          {activeTab === 'mcp' && (
            <McpCenterTab
              servers={mcpServers}
              onRunTerminalCmd={() => {
                setIsTerminalOpen(true);
              }}
            />
          )}
          {activeTab === 'data' && <DataHubTab />}
          {activeTab === 'automation' && <AutomationTab />}
          {activeTab === 'monitoring' && <MonitoringTab hardware={hardware} />}
          {activeTab === 'marketplace' && <MarketplaceTab />}
          {activeTab === 'community' && <CommunityTab />}
          {activeTab === 'settings' && <SettingsTab />}
          {activeTab === 'status' && <SystemStatusTab />}
        </main>
      </div>

      {/* Bottom Module Navigation Dock (Reference Image 3) */}
      <footer className="h-14 border-t border-gray-800/80 bg-[#060810]/95 px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 overflow-x-auto w-full max-w-7xl mx-auto py-1">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 whitespace-nowrap transition-all shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'bg-gray-900/60 text-gray-400 hover:text-white border border-gray-800'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 text-cyan-400" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </footer>

      {/* Global Modals & Drawers */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={setActiveTab}
      />

      <TerminalDrawer
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        activeTab={activeTab}
      />

      <AiAssistantDrawer
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      <SetupPlanModal
        project={selectedSetupProject}
        isOpen={!!selectedSetupProject}
        onClose={() => setSelectedSetupProject(null)}
        onRunTerminalCmd={(_cmd) => {
          setIsTerminalOpen(true);
        }}
      />

      <ServerEnvironmentInspector
        isOpen={isServerInspectorOpen}
        onClose={() => setIsServerInspectorOpen(false)}
      />
    </div>
  );
};
