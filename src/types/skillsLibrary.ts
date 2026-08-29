export type SkillCategory =
  | 'Research'
  | 'Coding'
  | 'Web'
  | 'Documents'
  | 'Vision'
  | 'Data'
  | 'Automation'
  | 'Productivity'
  | 'Security'
  | 'DevOps'
  | 'Database'
  | 'RAG'
  | 'MCP'
  | 'Browser'
  | 'Computer Use'
  | 'FileSystem'
  | 'Analytics'
  | 'Custom';

export type ModelCompatibility = 'Gemini' | 'Ollama' | 'Qwen2.5-VL' | 'Local-Only' | 'Cloud-Fallback';

export interface PermissionManifest {
  filesystem: { read: boolean; write: boolean; delete: boolean };
  network: { http: boolean; externalApi: boolean };
  terminal: { execute: boolean };
  browser: { access: boolean };
  secrets: { read: boolean };
}

export interface SkillHardwareRequirements {
  cpu: string;
  ram: string; // e.g. "8GB"
  vram: string; // e.g. "4GB"
  isHeavy: boolean;
}

export interface SkillItemFull {
  id: string;
  name: string;
  description: string;
  category: SkillCategory;
  version: string;
  author: string;
  source: 'Local' | 'GitHub' | 'MCP' | 'Community' | 'Verified Marketplace';
  repoUrl?: string;
  icon?: string;
  rating: number;
  runsCount: number;
  securityScore: number; // 0 - 100
  securityStatus: 'VERIFIED' | 'SANDBOXED' | 'UNVERIFIED' | 'HIGH_RISK';
  permissions: PermissionManifest;
  models: ModelCompatibility[];
  recommendedModel: string;
  hardware: SkillHardwareRequirements;
  isInstalled: boolean;
  isEnabled: boolean;
  isVerified: boolean;
  tags: string[];
  systemInstructions?: string;
  inputs?: Array<{ name: string; type: string; required: boolean; description: string }>;
  outputs?: Array<{ name: string; type: string; description: string }>;
  dependencies?: string[];
  packName?: string;
  linkedinRefUrl?: string;
  youtubeRefUrl?: string;
  changelog?: string;
  createdAt: string;
  lastUsedAt?: string;
}

export interface SkillPack {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: SkillCategory;
  skillCount: number;
  installedCount: number;
  badge: string;
  icon: string;
  sourceUrl?: string;
  skills: SkillItemFull[];
}

export interface SkillExecutionLog {
  id: string;
  skillId: string;
  skillName: string;
  timestamp: string;
  provider: 'Gemini' | 'Ollama' | 'Local';
  modelUsed: string;
  latencyMs: number;
  tokensUsed: number;
  status: 'SUCCESS' | 'ERROR' | 'SANDBOX_BLOCKED';
  inputSnippet: string;
  outputSnippet: string;
  logs: string[];
}

export interface MCPServerItem {
  id: string;
  name: string;
  transport: 'stdio' | 'sse' | 'websocket';
  status: 'CONNECTED' | 'DISCONNECTED' | 'ERROR';
  toolsCount: number;
  tools: string[];
  lastUsed: string;
}
