import React, { useState, useEffect } from 'react';
import {
  Zap,
  Play,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Terminal,
  Shield,
  Settings,
  Trash2,
  ExternalLink,
  Code,
  Download,
  Globe,
  Lock,
  Key,
  Server,
  Activity,
  Cpu,
  HelpCircle,
  Sparkles,
  Copy,
  Check,
  X,
  Radio,
  Sliders,
  ChevronRight,
  FileText,
  Layers,
  Eye,
  GitBranch,
  Table,
  BarChart3,
  ShieldCheck,
  ShieldAlert,
  Hash,
  ArrowRight,
  Clock,
  Calendar,
  Pause,
  RotateCcw,
  UserCheck,
  Command,
  Maximize2,
  Minimize2,
  Workflow as WorkflowIcon,
  PlayCircle
} from 'lucide-react';
import {
  getEngineAdapters,
  testEngineHealth,
  getWorkflows,
  getExecutionRuns,
  computeAutomationMetrics,
  calculateNext5CronRuns,
  synthesizeCronExplanation,
  executeWorkflowRun,
  generateWorkflowFromPrompt,
  generateWorkflowWithAI,
  type EngineAdapter,
  type EngineType,
  type EngineStatus,
  type WorkflowItem,
  type WorkflowNode,
  type ExecutionRun
} from '../../services/automationHubService';

export const AutomationHubTab: React.FC = () => {
  // Navigation Sub-Tabs (Left Sidebar Selection)
  const [activeTab, setActiveTab] = useState<
    | 'OVERVIEW'
    | 'WORKFLOWS'
    | 'CANVAS'
    | 'TEMPLATES'
    | 'SCHEDULES'
    | 'EXECUTIONS'
    | 'TRIGGERS'
    | 'ENGINES'
    | 'QUEUES'
    | 'APPROVALS'
    | 'SECRETS'
    | 'MONITORING'
    | 'AI_BUILD'
  >('OVERVIEW');

  // Service State
  const [engines, setEngines] = useState<EngineAdapter[]>(() => getEngineAdapters());
  const [workflows, setWorkflows] = useState<WorkflowItem[]>(() => getWorkflows());
  const [executions, setExecutions] = useState<ExecutionRun[]>(() => getExecutionRuns());
  const [metrics, setMetrics] = useState(() => computeAutomationMetrics());

  // Command Palette Overlay State
  const [isCmdPaletteOpen, setIsCmdPaletteOpen] = useState(false);
  const [cmdSearchQuery, setCmdSearchQuery] = useState('');

  // Selected Workflow Inspector & Canvas
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowItem | null>(workflows[0] || null);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(workflows[0]?.nodes[0] || null);

  // Execution Run State
  const [isRunningWorkflow, setIsRunningWorkflow] = useState(false);
  const [activeExecutionRun, setActiveExecutionRun] = useState<ExecutionRun | null>(executions[0] || null);

  // Scheduler Cron Calculator State
  const [cronExpression, setCronExpression] = useState('0 9 * * 1-5');
  const [selectedTimezone, setSelectedTimezone] = useState('Asia/Kolkata');
  const [nextRuns, setNextRuns] = useState<string[]>(() => calculateNext5CronRuns('0 9 * * 1-5', 'Asia/Kolkata'));

  // AI Workflow Builder State
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingAiWorkflow, setIsGeneratingAiWorkflow] = useState(false);

  // Engine Test State
  const [testingEngineId, setTestingEngineId] = useState<EngineType | null>(null);
  const [engineTestMessage, setEngineTestMessage] = useState<string | null>(null);

  // Refresh All State
  const refreshAll = () => {
    setEngines(getEngineAdapters());
    setWorkflows(getWorkflows());
    setExecutions(getExecutionRuns());
    setMetrics(computeAutomationMetrics());
  };

  // Keyboard shortcut listener for Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Update next runs on cron or timezone change
  useEffect(() => {
    setNextRuns(calculateNext5CronRuns(cronExpression, selectedTimezone));
  }, [cronExpression, selectedTimezone]);

  // Handle Engine Health Check
  const handleHealthCheck = async (engineId: EngineType) => {
    setTestingEngineId(engineId);
    const res = await testEngineHealth(engineId);
    setEngineTestMessage(res.message);
    setTestingEngineId(null);
    refreshAll();
  };

  // Handle Workflow Execution
  const handleRunWorkflow = async (wfId: string) => {
    setIsRunningWorkflow(true);
    const run = await executeWorkflowRun(wfId);
    setActiveExecutionRun(run);
    setIsRunningWorkflow(false);
    refreshAll();
  };

  // Handle AI Workflow Build
  const handleBuildAiWorkflow = async () => {
    if (!aiPrompt.trim()) return;
    setIsGeneratingAiWorkflow(true);
    try {
      const { workflow } = await generateWorkflowWithAI(aiPrompt);
      setSelectedWorkflow(workflow);
      setSelectedNode(workflow.nodes[0] || null);
      refreshAll();
      setActiveTab('CANVAS');
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsGeneratingAiWorkflow(false);
    }
  };

  return (
    <div className="space-y-6 text-left pb-16 font-sans">
      {/* Top Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-[#0a0d1d] via-[#101633] to-[#180e2b] p-6 shadow-2xl">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-cyan-400" /> Automation Nervous System
              </span>
              <span className="px-2.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
                CPU-Bound Workers
              </span>
              <span className="px-2.5 py-0.5 rounded bg-purple-950/80 border border-purple-500/40 text-purple-300 text-[10px] font-mono font-bold">
                Ctrl+K Command Palette
              </span>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
              AUTOMATION HUB <span className="text-xs font-mono font-normal text-cyan-400 uppercase tracking-widest px-2.5 py-1 rounded bg-cyan-950/60 border border-cyan-500/30">Workflows &amp; Schedules</span>
            </h1>

            <p className="text-sm font-semibold text-gray-200">
              "Automate work across your agents, data, tools and services."
            </p>
            <p className="text-xs text-gray-400 max-w-3xl leading-relaxed">
              Create, validate, schedule, execute, monitor, retry, pause, resume, and audit automation workflows across native Atlas engines, n8n, Activepieces, and Windmill.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <button
              onClick={() => setActiveTab('CANVAS')}
              className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" /> New Workflow
            </button>

            <button
              onClick={() => setActiveTab('AI_BUILD')}
              className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
            >
              <Sparkles className="w-4 h-4" /> AI Build
            </button>

            <button
              onClick={() => setActiveTab('ENGINES')}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
            >
              <Server className="w-4 h-4" /> Connect Engine
            </button>

            <button
              onClick={() => setIsCmdPaletteOpen(true)}
              className="px-3 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white font-mono text-xs flex items-center gap-1.5"
            >
              <Command className="w-3.5 h-3.5 text-cyan-400" /> Cmd + K
            </button>
          </div>
        </div>
      </div>

      {/* Real Runtime Metrics Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 font-mono text-xs">
        <div className="glass-card p-3 border-cyan-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Active Workflows</div>
          <div className="text-lg font-black text-white">{metrics.activeWorkflows}</div>
        </div>

        <div className="glass-card p-3 border-purple-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Scheduled</div>
          <div className="text-lg font-black text-purple-300">{metrics.scheduledWorkflows}</div>
        </div>

        <div className="glass-card p-3 border-emerald-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Succeeded</div>
          <div className="text-lg font-black text-emerald-400">{metrics.succeededCount}</div>
        </div>

        <div className="glass-card p-3 border-pink-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Failed Runs</div>
          <div className="text-lg font-black text-white">{metrics.failedCount}</div>
        </div>

        <div className="glass-card p-3 border-cyan-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Avg Duration</div>
          <div className="text-lg font-black text-cyan-300">{metrics.avgDurationMs}ms</div>
        </div>

        <div className="glass-card p-3 border-indigo-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Queue Depth</div>
          <div className="text-lg font-black text-indigo-300">{metrics.queueDepth} Jobs</div>
        </div>

        <div className="glass-card p-3 border-emerald-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Worker Health</div>
          <div className="text-[11px] font-bold text-emerald-400 truncate">2 Workers OK</div>
        </div>

        <div className="glass-card p-3 border-cyan-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Engine Adapters</div>
          <div className="text-lg font-black text-cyan-400">{engines.filter((e) => e.status === 'HEALTHY' || e.status === 'CONNECTED').length} Ready</div>
        </div>
      </div>

      {/* Main Layout Grid: Left Sidebar Navigation + Center Workspace + Right Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT SIDEBAR NAVIGATION */}
        <div className="lg:col-span-2 space-y-2 font-mono text-xs">
          <div className="glass-card p-3 border-cyan-500/20 space-y-1">
            <div className="text-[10px] font-bold text-cyan-400 uppercase px-2 py-1">Automation Nav</div>
            {[
              { id: 'OVERVIEW', label: 'Overview', icon: Layers },
              { id: 'WORKFLOWS', label: 'Workflows', icon: WorkflowIcon },
              { id: 'CANVAS', label: 'Workflow Builder', icon: GitBranch },
              { id: 'TEMPLATES', label: 'Templates', icon: FileText },
              { id: 'SCHEDULES', label: 'Schedules', icon: Clock },
              { id: 'EXECUTIONS', label: 'Executions', icon: PlayCircle },
              { id: 'ENGINES', label: 'Engine Adapters', icon: Server },
              { id: 'AI_BUILD', label: 'AI Build', icon: Sparkles },
              { id: 'QUEUES', label: 'Queue Center', icon: Activity },
              { id: 'APPROVALS', label: 'Approvals', icon: UserCheck },
              { id: 'SECRETS', label: 'Secrets Vault', icon: Key },
              { id: 'MONITORING', label: 'Monitoring', icon: BarChart3 }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full px-3 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/50 shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-gray-900/60'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER WORKSPACE AREA */}
        <div className="lg:col-span-7 space-y-4">
          {/* SUB-TAB 1: OVERVIEW */}
          {activeTab === 'OVERVIEW' && (
            <div className="space-y-4 font-mono text-xs">
              <div className="glass-card p-6 border-cyan-500/20 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                    <WorkflowIcon className="w-4 h-4 text-cyan-400" /> Active Automation Workflows
                  </h3>
                  <span className="text-gray-400 text-xs">{workflows.length} Workflows Configured</span>
                </div>

                <div className="space-y-3">
                  {workflows.map((wf) => (
                    <div key={wf.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 text-[10px] font-bold border border-cyan-500/30">
                            {wf.engine}
                          </span>
                          <span className="font-bold text-white text-sm">{wf.name}</span>
                          <span className="text-gray-400 text-[10px]">{wf.version}</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> {wf.state}
                        </span>
                      </div>

                      <p className="text-xs text-gray-400">{wf.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px] text-gray-300 pt-2 border-t border-gray-900">
                        <div>Trigger: <strong className="text-cyan-300">{wf.triggerType}</strong></div>
                        <div>Success Rate: <strong className="text-emerald-400">{wf.successRate}%</strong></div>
                        <div>Duration: <strong className="text-purple-300">{wf.avgDurationMs}ms</strong></div>
                        <div>Timezone: <strong className="text-gray-200">{wf.timezone}</strong></div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-[10px] text-gray-400">Next Run: {wf.nextRunAt}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleRunWorkflow(wf.id)}
                            disabled={isRunningWorkflow}
                            className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] flex items-center gap-1 shadow-md"
                          >
                            <Play className="w-3 h-3 fill-white" /> Run Now
                          </button>
                          <button
                            onClick={() => {
                              setSelectedWorkflow(wf);
                              setSelectedNode(wf.nodes[0] || null);
                              setActiveTab('CANVAS');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-cyan-300 hover:text-white text-[11px] font-bold"
                          >
                            Open Canvas &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 2: WORKFLOW BUILDER CANVAS */}
          {activeTab === 'CANVAS' && selectedWorkflow && (
            <div className="glass-card p-6 border-cyan-500/30 space-y-6 font-mono text-xs">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <GitBranch className="w-4 h-4 text-cyan-400" /> Canvas: {selectedWorkflow.name}
                  </h3>
                  <p className="text-xs text-gray-400">Engine: {selectedWorkflow.engine} • Timezone: {selectedWorkflow.timezone}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleRunWorkflow(selectedWorkflow.id)}
                    disabled={isRunningWorkflow}
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg"
                  >
                    {isRunningWorkflow ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
                    {isRunningWorkflow ? 'Executing...' : 'Test Workflow'}
                  </button>
                </div>
              </div>

              {/* Node Sequence Interactive Canvas */}
              <div className="space-y-4">
                <div className="text-gray-300 font-bold text-xs">Workflow Node Execution Chain:</div>
                <div className="flex flex-col items-center gap-3 py-4 bg-gray-950/80 p-6 rounded-2xl border border-gray-850">
                  {selectedWorkflow.nodes.map((node, index) => (
                    <React.Fragment key={node.id}>
                      <div
                        onClick={() => setSelectedNode(node)}
                        className={`w-full max-w-lg p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                          selectedNode?.id === node.id
                            ? 'border-cyan-400 bg-cyan-950/40 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                            : 'border-gray-800 bg-gray-900/60 hover:border-gray-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg bg-cyan-950 text-cyan-300 font-bold flex items-center justify-center border border-cyan-500/40 text-xs">
                            {index + 1}
                          </span>
                          <div>
                            <div className="font-bold text-white text-xs">{node.name}</div>
                            <div className="text-[10px] text-gray-400">{node.category} :: {node.type}</div>
                          </div>
                        </div>

                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                          EXECUTABLE
                        </span>
                      </div>

                      {index < selectedWorkflow.nodes.length - 1 && (
                        <div className="flex flex-col items-center text-cyan-400">
                          <ArrowRight className="w-4 h-4 rotate-90" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 3: ENGINE ADAPTERS CENTER */}
          {activeTab === 'ENGINES' && (
            <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                  <Server className="w-4 h-4 text-purple-400" /> Pluggable Workflow Engine Adapters
                </h3>
                <span className="text-gray-400 text-xs">4 Adapters Registered</span>
              </div>

              {engineTestMessage && (
                <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs">
                  {engineTestMessage}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {engines.map((eng) => (
                  <div key={eng.id} className="p-5 rounded-xl bg-gray-950 border border-gray-800 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-base">{eng.name}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          eng.status === 'HEALTHY' || eng.status === 'CONNECTED' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' : 'bg-gray-900 text-gray-400'
                        }`}>
                          {eng.status}
                        </span>
                      </div>

                      <div className="text-[11px] text-gray-400">{eng.version} • {eng.githubUrl}</div>

                      <div className="space-y-1 pt-1">
                        <div className="text-[10px] text-gray-400 uppercase font-bold">Capabilities:</div>
                        <div className="flex flex-wrap gap-1">
                          {eng.capabilities.map((cap) => (
                            <span key={cap} className="px-2 py-0.5 rounded bg-gray-900 text-cyan-300 text-[10px] border border-gray-800">
                              {cap}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleHealthCheck(eng.id)}
                      disabled={testingEngineId === eng.id}
                      className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center justify-center gap-1.5 shadow-md"
                    >
                      {testingEngineId === eng.id ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Activity className="w-3.5 h-3.5" />}
                      {testingEngineId === eng.id ? 'Checking Engine Health...' : 'Run Health Check'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUB-TAB 4: SCHEDULES & TIMEZONE CRON BUILDER */}
          {activeTab === 'SCHEDULES' && (
            <div className="glass-card p-6 border-cyan-500/30 space-y-6 font-mono text-xs">
              <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" /> Timezone-Aware Scheduler &amp; Cron Synthesizer
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-300 font-bold block mb-1">Cron Expression:</label>
                  <input
                    type="text"
                    value={cronExpression}
                    onChange={(e) => setCronExpression(e.target.value)}
                    placeholder="0 9 * * 1-5"
                    className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="text-gray-300 font-bold block mb-1">Execution Timezone (IANA):</label>
                  <select
                    value={selectedTimezone}
                    onChange={(e) => setSelectedTimezone(e.target.value)}
                    className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none font-bold"
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata (IST +05:30)</option>
                    <option value="UTC">UTC (Coordinated Universal Time)</option>
                    <option value="America/New_York">America/New_York (EST/EDT)</option>
                    <option value="Europe/London">Europe/London (GMT/BST)</option>
                    <option value="Asia/Tokyo">Asia/Tokyo (JST +09:00)</option>
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                <div className="font-bold text-white">Synthesized Explanation:</div>
                <div className="text-emerald-400 font-bold text-xs">
                  "{synthesizeCronExplanation(cronExpression, selectedTimezone)}"
                </div>
              </div>

              {/* Next 5 Runs Calculator */}
              <div className="space-y-2">
                <div className="font-bold text-white">Calculated Next 5 Scheduled Executions:</div>
                <div className="space-y-1">
                  {nextRuns.map((run, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-gray-950 border border-gray-850 text-cyan-300 font-mono text-xs flex items-center justify-between">
                      <span>Run #{idx + 1}</span>
                      <span>{run}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 5: AI BUILD & MODEL ROUTER */}
          {activeTab === 'AI_BUILD' && (
            <div className="glass-card p-6 border-pink-500/30 space-y-6 font-mono text-xs">
              <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400" /> AI Workflow Builder &amp; Model Routing Engine
              </h3>

              <div className="space-y-3">
                <label className="text-gray-300 font-bold block">Describe the workflow you want to generate:</label>
                <textarea
                  rows={4}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g. Every morning, fetch new GitHub issues, summarize with Gemini, classify severity, require human approval for high risk, and notify Telegram..."
                  className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-pink-500/50"
                />

                <button
                  onClick={handleBuildAiWorkflow}
                  disabled={isGeneratingAiWorkflow || !aiPrompt}
                  className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg"
                >
                  {isGeneratingAiWorkflow ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  {isGeneratingAiWorkflow ? 'Generating Workflow Architecture...' : 'Generate AI Workflow Architecture'}
                </button>
              </div>

              {/* Model Routing Policy */}
              <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                <div className="font-bold text-white">Active AI Model Routing Policy:</div>
                <div className="text-gray-300 text-[11px] space-y-1">
                  <div>• Primary Reasoning: <strong className="text-cyan-300">Gemini-1.5-Pro (Cloud API)</strong></div>
                  <div>• Local Fallback: <strong className="text-emerald-400">Ollama (qwen2.5vl:7b-q4_K_M)</strong></div>
                  <div>• Local Vision OCR: <strong className="text-purple-300">Qwen2.5-VL</strong></div>
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 6: EXECUTIONS LOG STREAM */}
          {activeTab === 'EXECUTIONS' && activeExecutionRun && (
            <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                    <PlayCircle className="w-4 h-4 text-cyan-400" /> Execution Log Stream: {activeExecutionRun.id}
                  </h3>
                  <div className="text-gray-400 text-[10px]">{activeExecutionRun.workflowName} ({activeExecutionRun.version})</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold">
                  {activeExecutionRun.state}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-emerald-300 font-mono text-[11px] space-y-1 max-h-80 overflow-y-auto">
                {activeExecutionRun.logs.map((log, idx) => (
                  <div key={idx}>{log}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT CONTEXT INSPECTOR / LIVE TELEMETRY */}
        <div className="lg:col-span-3 space-y-4 font-mono text-xs">
          {/* Active Node Inspector */}
          {selectedNode ? (
            <div className="glass-card p-5 border-cyan-500/30 space-y-3 sticky top-24">
              <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                <h4 className="font-bold text-white uppercase text-xs flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" /> Node Inspector
                </h4>
                <span className="text-[10px] text-cyan-300">{selectedNode.category}</span>
              </div>

              <div>
                <div className="font-bold text-white text-sm">{selectedNode.name}</div>
                <div className="text-gray-400 text-[10px]">Type: {selectedNode.type}</div>
              </div>

              <div className="p-2.5 rounded-xl bg-gray-950 border border-gray-850 space-y-1">
                <div className="text-gray-400 text-[10px]">Vault Credentials Reference:</div>
                <div className="text-cyan-300 font-mono text-[10px]">{selectedNode.credentialsRef || '{{variables.GITHUB_PAT_TOKEN}}'}</div>
              </div>

              <button
                onClick={() => handleRunWorkflow(selectedWorkflow?.id || '')}
                className="w-full py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-md"
              >
                <Play className="w-3.5 h-3.5 fill-white" /> Test This Node
              </button>
            </div>
          ) : (
            <div className="glass-card p-6 text-center text-gray-500 italic">Select a node from canvas to inspect configuration.</div>
          )}
        </div>
      </div>

      {/* COMMAND PALETTE OVERLAY (Ctrl + K) */}
      {isCmdPaletteOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-start justify-center pt-24 p-4">
          <div className="glass-card p-4 max-w-xl w-full border-cyan-500/40 space-y-3 font-mono text-xs shadow-2xl">
            <div className="flex items-center gap-2 border-b border-gray-800 pb-3">
              <Command className="w-4 h-4 text-cyan-400" />
              <input
                type="text"
                autoFocus
                value={cmdSearchQuery}
                onChange={(e) => setCmdSearchQuery(e.target.value)}
                placeholder="Search automation commands (e.g., New Workflow, Run, AI Build)..."
                className="w-full bg-transparent text-white outline-none text-sm"
              />
              <button onClick={() => setIsCmdPaletteOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              {[
                { label: 'Create New Workflow Canvas', tab: 'CANVAS' },
                { label: 'AI Build Workflow Architecture', tab: 'AI_BUILD' },
                { label: 'Configure Pluggable Engine Adapters', tab: 'ENGINES' },
                { label: 'View Timezone Scheduler & Crons', tab: 'SCHEDULES' },
                { label: 'View Real Execution Logs Stream', tab: 'EXECUTIONS' }
              ].map((cmd) => (
                <div
                  key={cmd.label}
                  onClick={() => {
                    setActiveTab(cmd.tab as any);
                    setIsCmdPaletteOpen(false);
                  }}
                  className="p-2.5 rounded-xl hover:bg-cyan-950/60 hover:text-cyan-300 text-gray-200 cursor-pointer flex items-center justify-between"
                >
                  <span>{cmd.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
