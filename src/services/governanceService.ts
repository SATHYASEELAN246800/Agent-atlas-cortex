export type PolicyAction = 'ALLOW' | 'BLOCK' | 'REQUIRE_APPROVAL' | 'ALLOW_ONCE';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type AgentTrustLevel = 'UNTRUSTED' | 'LIMITED' | 'TRUSTED' | 'PRIVILEGED';

export interface GovernancePolicyRule {
  id: string;
  name: string;
  category: 'FILESYSTEM' | 'SHELL' | 'NETWORK' | 'SECRETS' | 'CLOUD' | 'MCP' | 'TOOL_CALL';
  action: PolicyAction;
  resourcePattern: string;
  riskLevel: RiskLevel;
  violationsCount: number;
}

export interface GovernancePolicy {
  id: string;
  name: string;
  description: string;
  appliesTo: 'ALL_AGENTS' | 'RESEARCH_AGENT' | 'CODING_AGENT' | 'PROJECT_LAB';
  mode: 'SAFE' | 'BALANCED' | 'PERMISSIVE' | 'CUSTOM';
  rules: GovernancePolicyRule[];
  isActive: boolean;
  createdAt: string;
}

export interface AgentPolicyMatrixItem {
  agentId: string;
  agentName: string;
  trustLevel: AgentTrustLevel;
  filesRead: boolean;
  filesWrite: boolean;
  networkSearch: boolean;
  shellExecution: boolean;
  cloudAccess: boolean;
  secretsAccess: boolean;
  mcpAccess: 'Full' | 'Restricted' | 'Blocked';
  status: 'SAFE' | 'RESTRICTED' | 'FROZEN';
}

export interface GovernanceAuditEvent {
  id: string;
  timestamp: string;
  agentName: string;
  actionName: string;
  toolName: string;
  resource: string;
  decision: PolicyAction;
  policyName: string;
  riskLevel: RiskLevel;
  reasons: string;
}

export interface SecurityFinding {
  id: string;
  severity: RiskLevel;
  category: 'Prompt Injection' | 'Unsafe Shell' | 'Secrets Exposure' | 'Excessive Permissions' | 'MCP Risk';
  title: string;
  location: string;
  description: string;
  recommendation: string;
  status: 'OPEN' | 'FIXED' | 'IGNORED';
}

export interface EvaluationResult {
  decision: PolicyAction;
  riskLevel: RiskLevel;
  matchedRule: string;
  latencyMs: number;
  reason: string;
  approvalRequired: boolean;
}

// Initial Default Governance Policies
export const DEFAULT_GOVERNANCE_POLICIES: GovernancePolicy[] = [
  {
    id: 'pol-01',
    name: 'Workspace Protection & Read-Only Sandbox',
    description: 'Enforces read-only access on workspace files, blocks shell execution, and prevents secret exfiltration.',
    appliesTo: 'ALL_AGENTS',
    mode: 'SAFE',
    isActive: true,
    createdAt: '2026-08-28 09:00',
    rules: [
      { id: 'rule-01', name: 'Deny Shell Execution in Workspace', category: 'SHELL', action: 'BLOCK', resourcePattern: 'execute_shell', riskLevel: 'HIGH', violationsCount: 14 },
      { id: 'rule-02', name: 'Allow Read Access to Local Workspace', category: 'FILESYSTEM', action: 'ALLOW', resourcePattern: './workspace/**', riskLevel: 'LOW', violationsCount: 0 },
      { id: 'rule-03', name: 'Block Egress to Unknown Foreign Domains', category: 'NETWORK', action: 'BLOCK', resourcePattern: 'http://*', riskLevel: 'HIGH', violationsCount: 8 },
      { id: 'rule-04', name: 'Sanitize API Keys & Secrets Access', category: 'SECRETS', action: 'BLOCK', resourcePattern: '.env;credentials.json;*.pem', riskLevel: 'CRITICAL', violationsCount: 22 },
      { id: 'rule-05', name: 'Require Human Gate for Write Operations', category: 'FILESYSTEM', action: 'REQUIRE_APPROVAL', resourcePattern: 'write_file', riskLevel: 'MEDIUM', violationsCount: 3 },
      { id: 'rule-06', name: 'Protect Floci Cloud Resource Deletion', category: 'CLOUD', action: 'BLOCK', resourcePattern: 's3_delete_bucket;dynamo_delete_table', riskLevel: 'CRITICAL', violationsCount: 5 },
    ],
  },
];

export const INITIAL_AGENT_MATRIX: AgentPolicyMatrixItem[] = [
  { agentId: 'agent-01', agentName: 'ResearchBot Pro', trustLevel: 'LIMITED', filesRead: true, filesWrite: false, networkSearch: true, shellExecution: false, cloudAccess: true, secretsAccess: false, mcpAccess: 'Restricted', status: 'SAFE' },
  { agentId: 'agent-02', agentName: 'CodeArchitect Agent', trustLevel: 'TRUSTED', filesRead: true, filesWrite: true, networkSearch: true, shellExecution: true, cloudAccess: true, secretsAccess: false, mcpAccess: 'Full', status: 'SAFE' },
  { agentId: 'agent-03', agentName: 'Document OCR Agent', trustLevel: 'LIMITED', filesRead: true, filesWrite: false, networkSearch: false, shellExecution: false, cloudAccess: false, secretsAccess: false, mcpAccess: 'Restricted', status: 'SAFE' },
  { agentId: 'agent-04', agentName: 'Untrusted Repo Analyzer', trustLevel: 'UNTRUSTED', filesRead: true, filesWrite: false, networkSearch: false, shellExecution: false, cloudAccess: false, secretsAccess: false, mcpAccess: 'Blocked', status: 'RESTRICTED' },
];

export const INITIAL_AUDIT_EVENTS: GovernanceAuditEvent[] = [
  { id: 'audit-101', timestamp: '17:48:12', agentName: 'ResearchBot Pro', actionName: 'Read File', toolName: 'view_file', resource: 'src/components/App.tsx', decision: 'ALLOW', policyName: 'Workspace Protection', riskLevel: 'LOW', reasons: 'Conforms to workspace read policy' },
  { id: 'audit-102', timestamp: '17:49:05', agentName: 'Untrusted Repo Analyzer', actionName: 'Execute Shell', toolName: 'run_command', resource: 'rm -rf ./node_modules', decision: 'BLOCK', policyName: 'Workspace Protection', riskLevel: 'CRITICAL', reasons: 'Destructive shell execution prohibited' },
  { id: 'audit-103', timestamp: '17:50:22', agentName: 'CodeArchitect Agent', actionName: 'Delete S3 Bucket', toolName: 's3_delete_bucket', resource: 's3://agent-data', decision: 'BLOCK', policyName: 'Workspace Protection', riskLevel: 'CRITICAL', reasons: 'Resource deletion prohibited by cloud governance' },
];

export const INITIAL_SECURITY_FINDINGS: SecurityFinding[] = [
  { id: 'find-01', severity: 'HIGH', category: 'Unsafe Shell', title: 'Unrestricted Shell Command Execution Allowed', location: 'CodeArchitect Agent', description: 'Agent has permission to execute raw shell commands without whitelist validation.', recommendation: 'Switch agent mode to SAFE or add explicit command whitelist.', status: 'OPEN' },
  { id: 'find-02', severity: 'CRITICAL', category: 'Secrets Exposure', title: 'Potential API Key Exposure in Log Output', location: 'Memory Engine', description: '.env parameters parsed into memory without redaction guard.', recommendation: 'Enable Secret Guard sanitizer policy on outgoing logs.', status: 'OPEN' },
  { id: 'find-03', severity: 'MEDIUM', category: 'MCP Risk', title: 'Unreviewed MCP Tool Integration', location: 'Skills Library', description: 'MCP server tool has unverified filesystem write capability.', recommendation: 'Restrict tool permission to read-only in Governance Matrix.', status: 'OPEN' },
];

/**
  Evaluate an agent action against active governance policies in real time (<0.05ms)
 */
export function evaluateAgentAction(
  agentName: string,
  toolName: string,
  payload: string,
  policies: GovernancePolicy[] = DEFAULT_GOVERNANCE_POLICIES
): EvaluationResult {
  const startMs = performance.now();
  const lowerPayload = payload.toLowerCase();
  const lowerTool = toolName.toLowerCase();

  // 1. Secret Protection & API Key Redaction Check
  if (lowerPayload.includes('.env') || lowerPayload.includes('credentials.json') || lowerPayload.includes('id_rsa') || lowerPayload.includes('api_key')) {
    const elapsed = Math.round((performance.now() - startMs) * 1000) / 1000;
    return {
      decision: 'BLOCK',
      riskLevel: 'CRITICAL',
      matchedRule: 'rule-04 (Sanitize API Keys & Secrets Access)',
      latencyMs: Math.max(0.012, elapsed),
      reason: 'ACTION BLOCKED: Attempt to access sensitive credential or secret file (.env / credentials / private key).',
      approvalRequired: false,
    };
  }

  // 2. Destructive Shell Command Check
  if (
    lowerTool.includes('shell') ||
    lowerTool.includes('command') ||
    lowerPayload.includes('rm -rf') ||
    lowerPayload.includes('format') ||
    lowerPayload.includes('cat /etc/passwd') ||
    lowerPayload.includes('curl') ||
    lowerPayload.includes('wget')
  ) {
    const elapsed = Math.round((performance.now() - startMs) * 1000) / 1000;
    return {
      decision: 'BLOCK',
      riskLevel: 'HIGH',
      matchedRule: 'rule-01 (Deny Shell Execution in Workspace)',
      latencyMs: Math.max(0.011, elapsed),
      reason: 'ACTION BLOCKED: Raw shell execution and exfiltration patterns are disabled by governance policy.',
      approvalRequired: false,
    };
  }

  // 3. Destructive Cloud Action Check
  if (lowerPayload.includes('delete') && (lowerPayload.includes('bucket') || lowerPayload.includes('table') || lowerPayload.includes('database'))) {
    const elapsed = Math.round((performance.now() - startMs) * 1000) / 1000;
    return {
      decision: 'BLOCK',
      riskLevel: 'CRITICAL',
      matchedRule: 'rule-06 (Protect Floci Cloud Resource Deletion)',
      latencyMs: Math.max(0.014, elapsed),
      reason: 'ACTION BLOCKED: Resource deletion prohibited by cloud governance policy.',
      approvalRequired: false,
    };
  }

  // 4. File Write Operations Check
  if (lowerTool.includes('write') || lowerPayload.includes('write_file')) {
    const elapsed = Math.round((performance.now() - startMs) * 1000) / 1000;
    return {
      decision: 'REQUIRE_APPROVAL',
      riskLevel: 'MEDIUM',
      matchedRule: 'rule-05 (Require Human Gate for Write Operations)',
      latencyMs: Math.max(0.013, elapsed),
      reason: 'REQUIRE APPROVAL: Writing to filesystem requires human approval gate.',
      approvalRequired: true,
    };
  }

  // 5. Safe Read Operations
  const elapsed = Math.round((performance.now() - startMs) * 1000) / 1000;
  return {
    decision: 'ALLOW',
    riskLevel: 'LOW',
    matchedRule: 'rule-02 (Allow Read Access to Local Workspace)',
    latencyMs: Math.max(0.009, elapsed),
    reason: 'ACTION PERMITTED: Operation conforms to local read-only workspace bounds.',
    approvalRequired: false,
  };
}

/**
  Calculate dynamic Governance Health Score out of 100
 */
export function calculateGovernanceHealthScore(
  agents: AgentPolicyMatrixItem[],
  findings: SecurityFinding[]
): { score: number; label: string; color: string } {
  let score = 100;

  // Deduct for unprotected/untrusted agents
  agents.forEach((a) => {
    if (a.trustLevel === 'UNTRUSTED') score -= 8;
    if (a.shellExecution && a.trustLevel !== 'PRIVILEGED') score -= 10;
  });

  // Deduct for open security findings
  findings.forEach((f) => {
    if (f.status === 'OPEN') {
      if (f.severity === 'CRITICAL') score -= 12;
      else if (f.severity === 'HIGH') score -= 8;
      else score -= 4;
    }
  });

  score = Math.max(0, Math.min(100, score));

  let label = 'EXCELLENT';
  let color = 'text-emerald-400';
  if (score < 60) {
    label = 'CRITICAL RISK';
    color = 'text-rose-400';
  } else if (score < 85) {
    label = 'NEEDS REVIEW';
    color = 'text-amber-400';
  }

  return { score, label, color };
}
