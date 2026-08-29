export type ComponentCategory =
  | 'START'
  | 'AI'
  | 'LOGIC'
  | 'TOOLS'
  | 'DATA'
  | 'MEMORY'
  | 'RAG'
  | 'MCP'
  | 'SKILLS'
  | 'CODE'
  | 'HUMAN'
  | 'SECURITY'
  | 'TESTING'
  | 'OUTPUT';

export interface ComponentItem {
  id: string;
  category: ComponentCategory;
  name: string;
  description: string;
  iconName: string;
  gradient: string;
  defaultConfig?: Record<string, any>;
}

export type NodeState = 'IDLE' | 'READY' | 'RUNNING' | 'SUCCESS' | 'WARNING' | 'ERROR' | 'BLOCKED';

export interface BuilderNode {
  id: string;
  type: string;
  category: ComponentCategory;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  state: NodeState;
  config: Record<string, any>;
  isCentralAgent?: boolean;
}

export interface BuilderConnection {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
  animated?: boolean;
}

export type ModelRoutingMode =
  | 'Gemini first'
  | 'Local first'
  | 'Lowest latency'
  | 'Lowest cost'
  | 'Privacy first'
  | 'Automatic';

export interface AgentConfig {
  id: string;
  name: string;
  description: string;
  role: string;
  goal: string;
  avatarBg: string;
  systemPrompt: string;
  primaryModel: string;
  fallbackModel: string;
  routingMode: ModelRoutingMode;
  temperature: number;
  maxTokens: number;
  contextWindow: number;
  privilegeRing: 'Ring 0' | 'Ring 1' | 'Ring 2' | 'Ring 3';
  memoryTypes: {
    shortTerm: boolean;
    longTerm: boolean;
    semantic: boolean;
    episodic: boolean;
    project: boolean;
  };
  enabledTools: string[];
  enabledSkills: string[];
  enabledMcpServers: string[];
  securityProfile: {
    fileAccess: 'READ_ONLY' | 'SCOPED' | 'UNRESTRICTED';
    shellExecution: 'DENY' | 'ASK' | 'ALLOW';
    networkAccess: boolean;
    secretAccess: boolean;
  };
}

export interface LogEvent {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS' | 'SECURITY';
  step: string;
  message: string;
  latencyMs?: number;
}
