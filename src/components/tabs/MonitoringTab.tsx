import React, { useState, useEffect } from 'react';
import {
  Activity,
  Search,
  Filter,
  RefreshCw,
  Download,
  Terminal,
  Shield,
  Settings,
  Server,
  Cpu,
  Sparkles,
  X,
  ChevronRight,
  FileText,
  Layers,
  GitBranch,
  BarChart3,
  ShieldAlert,
  ArrowRight,
  Clock,
  Command,
  PlayCircle,
  Radio,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Database,
  Cpu as CpuIcon,
  Workflow as WorkflowIcon,
  Brain,
  Key,
  Flame,
  Zap,
  Globe,
  SlidersHorizontal
} from 'lucide-react';
import {
  getMonitoringLogs,
  getTraceWaterfall,
  getSystemHealthStrip,
  getIncidentsList,
  getAlertRules,
  computeMonitoringMetrics,
  runSystemDiagnostics,
  analyzeErrorWithAI,
  type TelemetryLog,
  type TraceSpan,
  type SystemHealthItem,
  type IncidentItem,
  type AlertRule,
  type DiagnosticCheck,
  type EnvironmentType,
  type LogLevel
} from '../../services/monitoringService';
import type { HardwareInfo } from '../../types';

interface MonitoringTabProps {
  hardware?: HardwareInfo;
}

export const MonitoringTab: React.FC<MonitoringTabProps> = ({ hardware }) => {
  // Navigation Sub-Tabs
  const [activeSubTab, setActiveSubTab] = useState<
    | 'OVERVIEW'
    | 'LOGS'
    | 'METRICS'
    | 'TRACES'
    | 'ERRORS'
    | 'INCIDENTS'
    | 'ALERTS'
    | 'MODELS'
    | 'DIAGNOSTICS'
  >('OVERVIEW');

  // Controls State
  const [selectedEnv, setSelectedEnv] = useState<EnvironmentType>('ALL');
  const [timeRange, setTimeRange] = useState<string>('1h');
  const [isLiveConnected, setIsLiveConnected] = useState<boolean>(true);
  const [autoRefresh, setAutoRefresh] = useState<boolean>(true);

  // Data Store States
  const [logs, setLogs] = useState<TelemetryLog[]>(() => getMonitoringLogs('', 'ALL', 'ALL', selectedEnv));
  const [healthStrip, setHealthStrip] = useState<SystemHealthItem[]>(() => getSystemHealthStrip());
  const [incidents, setIncidents] = useState<IncidentItem[]>(() => getIncidentsList());
  const [alertRules, setAlertRules] = useState<AlertRule[]>(() => getAlertRules());
  const [metrics, setMetrics] = useState(() => computeMonitoringMetrics(timeRange, selectedEnv));

  // Log Explorer Search & Filters
  const [logSearch, setLogSearch] = useState('');
  const [selectedLogLevel, setSelectedLogLevel] = useState<string>('ALL');
  const [selectedService, setSelectedService] = useState<string>('ALL');
  const [logViewFormat, setLogViewFormat] = useState<'RAW' | 'JSON' | 'TABLE'>('TABLE');
  const [selectedLog, setSelectedLog] = useState<TelemetryLog | null>(logs[0] || null);

  // Trace Waterfall State
  const [selectedTraceId, setSelectedTraceId] = useState<string>('tr-8890a-112');
  const [traceWaterfall, setTraceWaterfall] = useState<TraceSpan[]>(() => getTraceWaterfall('tr-8890a-112'));

  // System Diagnostics Runner State
  const [isRunningDiagnostics, setIsRunningDiagnostics] = useState(false);
  const [diagnosticResults, setDiagnosticResults] = useState<DiagnosticCheck[] | null>(null);

  // AI Error Analysis Modal/Panel State
  const [aiAnalyzingLog, setAiAnalyzingLog] = useState<TelemetryLog | null>(null);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<any | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Command Palette State
  const [isCmdPaletteOpen, setIsCmdPaletteOpen] = useState(false);

  // Refresh Telemetry Data
  const refreshTelemetry = () => {
    setLogs(getMonitoringLogs(logSearch, selectedLogLevel, selectedService, selectedEnv));
    setHealthStrip(getSystemHealthStrip());
    setIncidents(getIncidentsList());
    setAlertRules(getAlertRules());
    setMetrics(computeMonitoringMetrics(timeRange, selectedEnv));
  };

  // Keyboard Shortcuts Listener (L=Logs, T=Traces, M=Metrics, A=Alerts, I=Incidents, D=Diagnostics, R=Refresh, Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdPaletteOpen((prev) => !prev);
      } else if (!isCmdPaletteOpen && e.target instanceof HTMLInputElement === false && e.target instanceof HTMLTextAreaElement === false) {
        const k = e.key.toLowerCase();
        if (k === 'l') setActiveSubTab('LOGS');
        if (k === 't') setActiveSubTab('TRACES');
        if (k === 'm') setActiveSubTab('METRICS');
        if (k === 'a') setActiveSubTab('ALERTS');
        if (k === 'i') setActiveSubTab('INCIDENTS');
        if (k === 'd') setActiveSubTab('DIAGNOSTICS');
        if (k === 'r') refreshTelemetry();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCmdPaletteOpen, selectedEnv, logSearch, selectedLogLevel, selectedService]);

  // Update logs on query change
  useEffect(() => {
    setLogs(getMonitoringLogs(logSearch, selectedLogLevel, selectedService, selectedEnv));
  }, [logSearch, selectedLogLevel, selectedService, selectedEnv]);

  // Handle Diagnostic Execution
  const handleRunDiagnostics = async () => {
    setIsRunningDiagnostics(true);
    const results = await runSystemDiagnostics();
    setDiagnosticResults(results);
    setIsRunningDiagnostics(false);
  };

  // Handle AI Root-Cause Analysis
  const handleRunAiAnalysis = async (log: TelemetryLog) => {
    setAiAnalyzingLog(log);
    setIsAnalyzing(true);
    const res = await analyzeErrorWithAI(log);
    setAiAnalysisResult(res);
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-6 text-left pb-16 font-sans">
      {/* Top Global Observability Header */}
      <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-gradient-to-r from-[#070912] via-[#0d1226] to-[#160a26] p-6 shadow-2xl">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border ${
                isLiveConnected
                  ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/80 border-rose-500/40 text-rose-300'
              }`}>
                <span className={`w-2 h-2 rounded-full ${isLiveConnected ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
                {isLiveConnected ? '[ LIVE TELEMETRY ]' : '[ DISCONNECTED ]'}
              </span>

              <span className="px-2.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold">
                OpenTelemetry Compatible
              </span>

              <span className="px-2.5 py-0.5 rounded bg-purple-950/80 border border-purple-500/40 text-purple-300 text-[10px] font-mono font-bold">
                Shortcuts: L, T, M, A, I, D, R
              </span>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
              MONITORING <span className="text-xs font-mono font-normal text-purple-400 uppercase tracking-widest px-2.5 py-1 rounded bg-purple-950/60 border border-purple-500/30">Logs &amp; Observability</span>
            </h1>

            <p className="text-xs text-gray-400 max-w-3xl leading-relaxed">
              Centralized observability layer tracking live logs, OpenTelemetry traces, model call fallbacks, MCP execution metrics, and AI root-cause diagnostics across Agent Atlas Cortex.
            </p>
          </div>

          {/* Header Action Controls */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {/* Time Range Selector */}
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-cyan-300 font-bold outline-none"
            >
              <option value="5m">Last 5 min</option>
              <option value="15m">Last 15 min</option>
              <option value="1h">Last 1 hour</option>
              <option value="6h">Last 6 hours</option>
              <option value="24h">Last 24 hours</option>
            </select>

            {/* Environment Selector */}
            <select
              value={selectedEnv}
              onChange={(e) => setSelectedEnv(e.target.value as EnvironmentType)}
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-purple-300 font-bold outline-none"
            >
              <option value="ALL">ENV: ALL</option>
              <option value="LOCAL">ENV: LOCAL</option>
              <option value="DEVELOPMENT">ENV: DEV</option>
              <option value="STAGING">ENV: STAGING</option>
              <option value="PRODUCTION">ENV: PROD</option>
              <option value="SANDBOX">ENV: SANDBOX</option>
            </select>

            {/* Diagnostics Runner */}
            <button
              onClick={handleRunDiagnostics}
              disabled={isRunningDiagnostics}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
            >
              {isRunningDiagnostics ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
              {isRunningDiagnostics ? 'Running Diagnostics...' : 'Run Diagnostics'}
            </button>

            <button
              onClick={refreshTelemetry}
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white"
              title="Refresh Telemetry (R)"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Top System Health Strip */}
      <div className="space-y-2 font-mono text-xs">
        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider px-1">System Health Matrix:</div>
        <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-2">
          {healthStrip.map((item) => (
            <div
              key={item.component}
              className={`p-2.5 rounded-xl border text-center space-y-1 ${
                item.status === 'HEALTHY'
                  ? 'bg-gray-950/80 border-emerald-500/30 text-emerald-300'
                  : item.status === 'WARNING'
                  ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                  : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
              }`}
            >
              <div className="text-[9px] font-bold truncate uppercase">{item.component}</div>
              <div className="text-[11px] font-black">{item.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Runtime Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 font-mono text-xs">
        <div className="glass-card p-3 border-purple-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Active Executions</div>
          <div className="text-lg font-black text-white">{metrics.activeExecutions}</div>
        </div>

        <div className="glass-card p-3 border-cyan-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Requests / Sec</div>
          <div className="text-lg font-black text-cyan-300">{metrics.requestsPerSec}</div>
        </div>

        <div className="glass-card p-3 border-emerald-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Error Rate</div>
          <div className="text-lg font-black text-emerald-400">{metrics.errorRatePercent}%</div>
        </div>

        <div className="glass-card p-3 border-purple-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">P95 Latency</div>
          <div className="text-lg font-black text-purple-300">{metrics.p95LatencyMs}ms</div>
        </div>

        <div className="glass-card p-3 border-cyan-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">P99 Latency</div>
          <div className="text-lg font-black text-cyan-400">{metrics.p99LatencyMs}ms</div>
        </div>

        <div className="glass-card p-3 border-indigo-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Model Calls</div>
          <div className="text-lg font-black text-indigo-300">{metrics.modelCallsTotal}</div>
        </div>

        <div className="glass-card p-3 border-pink-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Fallbacks</div>
          <div className="text-lg font-black text-pink-400">{metrics.fallbackEventsTotal}</div>
        </div>

        <div className="glass-card p-3 border-purple-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">MCP Calls</div>
          <div className="text-lg font-black text-purple-300">{metrics.mcpCallsTotal}</div>
        </div>
      </div>

      {/* Diagnostics Results Modal / Drawer if present */}
      {diagnosticResults && (
        <div className="glass-card p-6 border-cyan-500/40 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" /> System Diagnostics Results Suite (11 Services Checked)
            </h3>
            <button onClick={() => setDiagnosticResults(null)} className="text-gray-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {diagnosticResults.map((check) => (
              <div key={check.id} className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs">{check.name}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                    {check.status} ({check.latencyMs}ms)
                  </span>
                </div>
                <div className="text-[10px] text-gray-400">{check.details}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Layout Grid: Left Navigation + Center Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT SUB-NAVIGATION SIDEBAR */}
        <div className="lg:col-span-2 space-y-2 font-mono text-xs">
          <div className="glass-card p-3 border-purple-500/20 space-y-1">
            <div className="text-[10px] font-bold text-purple-400 uppercase px-2 py-1">Observability Nav</div>
            {[
              { id: 'OVERVIEW', label: 'System Overview', icon: Layers },
              { id: 'LOGS', label: 'Log Explorer', icon: FileText },
              { id: 'TRACES', label: 'Distributed Traces', icon: GitBranch },
              { id: 'METRICS', label: 'Metrics', icon: BarChart3 },
              { id: 'ERRORS', label: 'Errors & AI Analysis', icon: ShieldAlert },
              { id: 'INCIDENTS', label: 'Incidents', icon: Flame },
              { id: 'ALERTS', label: 'Alert Center', icon: Radio },
              { id: 'MODELS', label: 'AI Model Calls', icon: Brain },
              { id: 'DIAGNOSTICS', label: 'Diagnostics', icon: Activity }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id as any)}
                  className={`w-full px-3 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-purple-600/30 text-purple-300 border border-purple-500/50 shadow-md'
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
          {/* SUB-TAB 1: SYSTEM OVERVIEW PIPELINE */}
          {activeSubTab === 'OVERVIEW' && (
            <div className="space-y-6 font-mono text-xs">
              <div className="glass-card p-6 border-purple-500/20 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-400" /> High-Level System Request Pipeline Flow
                </h3>

                <div className="flex flex-wrap items-center justify-between gap-2 p-4 bg-gray-950 rounded-2xl border border-gray-850">
                  {['REQUESTS', 'API GATEWAY', 'AGENTS', 'WORKFLOWS', 'TOOLS / MCP', 'AI MODELS', 'DATA HUB', 'OUTPUT'].map((step, idx) => (
                    <React.Fragment key={step}>
                      <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/40 text-purple-300 text-center space-y-1">
                        <div className="text-[10px] font-bold">{step}</div>
                        <div className="text-[9px] text-emerald-400">100% OK</div>
                      </div>
                      {idx < 7 && <ArrowRight className="w-4 h-4 text-purple-400" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Real-Time Live Event Stream */}
              <div className="glass-card p-6 border-cyan-500/20 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" /> Real-Time Telemetry Event Stream
                </h3>

                <div className="space-y-2">
                  {logs.map((log) => (
                    <div
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        selectedLog?.id === log.id ? 'border-cyan-400 bg-cyan-950/30' : 'border-gray-850 bg-gray-950 hover:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          log.level === 'ERROR' ? 'bg-rose-950 text-rose-300 border border-rose-500/30' : 'bg-cyan-950 text-cyan-300 border border-cyan-500/30'
                        }`}>
                          {log.level}
                        </span>
                        <div>
                          <div className="font-bold text-white text-xs">{log.message}</div>
                          <div className="text-[10px] text-gray-400">{log.service} • {log.timestamp} • Trace: {log.traceId}</div>
                        </div>
                      </div>

                      <ChevronRight className="w-4 h-4 text-gray-500" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 2: LOG EXPLORER */}
          {activeSubTab === 'LOGS' && (
            <div className="glass-card p-6 border-purple-500/30 space-y-6 font-mono text-xs">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-800 pb-4">
                <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-400" /> OpenTelemetry Log Explorer
                </h3>

                {/* Log View Formats */}
                <div className="flex items-center gap-1 bg-gray-950 p-1 rounded-xl border border-gray-800">
                  {(['TABLE', 'JSON', 'RAW'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setLogViewFormat(fmt)}
                      className={`px-3 py-1 rounded-lg font-bold text-[10px] ${
                        logViewFormat === fmt ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Log Search & Filter Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  placeholder="Search logs by keyword, service, or trace ID..."
                  className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none"
                />

                <select
                  value={selectedLogLevel}
                  onChange={(e) => setSelectedLogLevel(e.target.value)}
                  className="p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 font-bold"
                >
                  <option value="ALL">Level: ALL</option>
                  <option value="INFO">Level: INFO</option>
                  <option value="NOTICE">Level: NOTICE</option>
                  <option value="WARNING">Level: WARNING</option>
                  <option value="ERROR">Level: ERROR</option>
                </select>

                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-purple-300 font-bold"
                >
                  <option value="ALL">Service: ALL</option>
                  <option value="AgentBuilder">Service: AgentBuilder</option>
                  <option value="McpCenter">Service: McpCenter</option>
                  <option value="AiRouter">Service: AiRouter</option>
                  <option value="DataHub">Service: DataHub</option>
                  <option value="AutomationHub">Service: AutomationHub</option>
                </select>
              </div>

              {/* Log View Renderer */}
              {logViewFormat === 'TABLE' && (
                <div className="space-y-2">
                  {logs.map((log) => (
                    <div
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer space-y-1 ${
                        selectedLog?.id === log.id ? 'border-purple-400 bg-purple-950/30' : 'border-gray-850 bg-gray-950 hover:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] text-gray-400">
                        <span>{log.timestamp} • {log.service} ({log.environment})</span>
                        <span className="text-cyan-300">Trace: {log.traceId}</span>
                      </div>
                      <div className="font-bold text-white text-xs">{log.message}</div>
                    </div>
                  ))}
                </div>
              )}

              {logViewFormat === 'JSON' && (
                <pre className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-emerald-300 font-mono text-[11px] overflow-x-auto max-h-96">
                  {JSON.stringify(logs, null, 2)}
                </pre>
              )}
            </div>
          )}

          {/* SUB-TAB 3: DISTRIBUTED TRACES & WATERFALL */}
          {activeSubTab === 'TRACES' && (
            <div className="glass-card p-6 border-cyan-500/30 space-y-6 font-mono text-xs">
              <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-cyan-400" /> OpenTelemetry Trace Waterfall (Trace ID: {selectedTraceId})
              </h3>

              <div className="space-y-3">
                {traceWaterfall.map((span, idx) => (
                  <div key={span.spanId} className="p-4 rounded-xl bg-gray-950 border border-gray-850 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs">{span.service} :: {span.operation}</span>
                      <span className="text-cyan-300 font-bold text-xs">{span.durationMs}ms</span>
                    </div>

                    <div className="relative w-full h-3 bg-gray-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                        style={{ width: `${Math.min(100, (span.durationMs / 4200) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUB-TAB 4: ERRORS & AI ROOT CAUSE ANALYZER */}
          {activeSubTab === 'ERRORS' && (
            <div className="glass-card p-6 border-rose-500/30 space-y-6 font-mono text-xs">
              <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" /> Error Log Explorer &amp; AI Root Cause Analyzer
              </h3>

              {logs.filter((l) => l.level === 'ERROR' || l.level === 'WARNING').map((log) => (
                <div key={log.id} className="p-4 rounded-xl bg-gray-950 border border-rose-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 font-bold text-[10px] border border-rose-500/30">
                      {log.level}
                    </span>
                    <span className="text-gray-400 text-[10px]">{log.timestamp}</span>
                  </div>

                  <div className="font-bold text-white text-xs">{log.message}</div>

                  <button
                    onClick={() => handleRunAiAnalysis(log)}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1.5 shadow-md"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Analyze with Gemini AI Root Cause
                  </button>
                </div>
              ))}

              {aiAnalysisResult && (
                <div className="p-5 rounded-xl bg-purple-950/40 border border-purple-500/40 space-y-2 text-purple-200">
                  <div className="font-bold text-white text-sm">Gemini AI Root Cause Analysis Conclusion:</div>
                  <div>• Likely Cause: <strong>{aiAnalysisResult.likelyCause}</strong></div>
                  <div>• Evidence: <strong>{aiAnalysisResult.evidence}</strong></div>
                  <div>• Recommended Fix: <strong>{aiAnalysisResult.recommendedFix}</strong></div>
                  <div>• Confidence: <strong>{(aiAnalysisResult.confidence * 100).toFixed(0)}%</strong></div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT CONTEXT INSPECTOR */}
        <div className="lg:col-span-3 space-y-4 font-mono text-xs">
          {selectedLog ? (
            <div className="glass-card p-5 border-purple-500/30 space-y-3 sticky top-24">
              <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                <h4 className="font-bold text-white uppercase text-xs flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-purple-400" /> Log Telemetry Details
                </h4>
                <span className="text-[10px] text-purple-300">{selectedLog.level}</span>
              </div>

              <div>
                <div className="font-bold text-white text-xs">{selectedLog.message}</div>
                <div className="text-gray-400 text-[10px] pt-1">Service: {selectedLog.service}</div>
              </div>

              <div className="p-3 rounded-xl bg-gray-950 border border-gray-850 space-y-1 text-[11px] text-gray-300">
                <div>Trace ID: <strong className="text-cyan-300">{selectedLog.traceId}</strong></div>
                <div>Span ID: <strong className="text-purple-300">{selectedLog.spanId}</strong></div>
                <div>Environment: <strong className="text-white">{selectedLog.environment}</strong></div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-6 text-center text-gray-500 italic">Select a log entry to inspect full metadata.</div>
          )}
        </div>
      </div>
    </div>
  );
};
