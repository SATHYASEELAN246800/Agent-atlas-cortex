export type ActiveTab =
  | 'dashboard'
  | 'discover'
  | 'projects'
  | 'builder'
  | 'memory'
  | 'skills'
  | 'models'
  | 'hardware'
  | 'sandbox'
  | 'governance'
  | 'security'
  | 'provenance'
  | 'mcp'
  | 'data'
  | 'automation'
  | 'monitoring'
  | 'marketplace'
  | 'community'
  | 'settings'
  | 'status';

export interface HardwareInfo {
  os: string;
  cpuModel: string;
  cpuCores: number;
  totalRamGB: number;
  availableRamGB: number;
  gpuName: string;
  hasDedicatedGpu: boolean;
  vramGB: number;
  totalStorageGB: number;
  freeStorageGB: number;
  backend: 'CUDA' | 'ROCm' | 'Metal' | 'CPU / OpenCL' | 'DirectML';
}

export interface ModelItem {
  id: string;
  name: string;
  size: string;
  quantization: string;
  recommendedRam: number;
  recommendedVram: number;
  fitScore: number;
  status: 'installed' | 'available' | 'downloading';
  hasVision: boolean;
  provider: 'Ollama' | 'Gemini' | 'Local Engine';
  downloadProgress?: number;
}

export interface AgentItem {
  id: string;
  name: string;
  type: string;
  framework: string;
  status: 'Running' | 'Idle' | 'Paused' | 'Error';
  model: string;
  lastActive: string;
  ring: 'Ring 0' | 'Ring 1' | 'Ring 2' | 'Ring 3';
  skillsCount: number;
  memorySize: string;
  avatarBg: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  framework: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  lastRun: string;
  status: 'Ready' | 'Configured' | 'Setup Required';
  stars: number;
  repoUrl: string;
  description: string;
  dependencies: string[];
  recommendedModel: string;
  setupSteps: string[];
}

export interface MemoryItem {
  id: string;
  source: string;
  content: string;
  type: 'Short-Term' | 'Long-Term' | 'Episodic' | 'Semantic' | 'Project';
  timestamp: string;
  confidence: number;
  relatedEntities: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  description: string;
  category: string;
  installed: boolean;
  enabled: boolean;
  version: string;
  author: string;
  requiredPermissions: string[];
}

export interface SecurityThreat {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  type: string;
  source: string;
  description: string;
  timestamp: string;
  status: 'Blocked' | 'Mitigated' | 'Resolved';
}

export interface McpServer {
  id: string;
  name: string;
  status: 'Connected' | 'Disconnected' | 'Error';
  toolsCount: number;
  resourcesCount: number;
  command: string;
  tools: string[];
}

export interface SystemLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  category: string;
}

export interface TerminalCommand {
  id: string;
  command: string;
  output: string;
  exitCode: number;
  timestamp: string;
  isDangerous?: boolean;
}
