export type MemoryCategory =
  | 'EPISODIC'
  | 'SEMANTIC'
  | 'PROCEDURAL'
  | 'WORKING'
  | 'CONVERSATIONAL'
  | 'PROJECT'
  | 'AGENT'
  | 'USER_PREFERENCES'
  | 'DOCUMENT'
  | 'KNOWLEDGE'
  | 'SKILL'
  | 'DECISION'
  | 'TASK_WORKFLOW'
  | 'TOOL_MCP'
  | 'VISUAL'
  | 'SYSTEM_ENV';

export type ImportanceLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type ConfidenceLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface EntityRef {
  name: string;
  category: 'Project' | 'Tool' | 'Library' | 'Model' | 'Person' | 'Repository' | 'Technology' | 'Concept';
}

export interface RelationshipRef {
  targetId: string;
  targetTitle: string;
  relation: 'related-to' | 'depends-on' | 'created-by' | 'used-by' | 'derived-from' | 'supports' | 'contradicts' | 'supersedes';
}

export interface ProceduralStep {
  step: number;
  desc: string;
  cmd?: string;
}

export interface MemoryItem {
  id: string;
  title: string;
  content: string;
  type: MemoryCategory;
  importance: ImportanceLevel;
  confidence: number; // 0.0 - 1.0
  confidenceLabel: ConfidenceLevel;
  isInferred: boolean;
  source: string;
  sourceType: 'User' | 'Conversation' | 'Document' | 'GitHub Repository' | 'Project' | 'Agent' | 'Tool' | 'MCP' | 'Workflow' | 'AI Generated' | 'Imported';
  projectId?: string;
  agentId?: string;
  tags: string[];
  entities: EntityRef[];
  relationships: RelationshipRef[];
  createdAt: string;
  lastAccessedAt: string;
  status: 'ACTIVE' | 'AGING' | 'STALE' | 'EXPIRED' | 'ARCHIVED';
  pinned: boolean;
  imageUrl?: string;
  extractedText?: string;
  proceduralSteps?: ProceduralStep[];
  aiReasoning?: string;
  redacted?: boolean;
}

export interface MemoryHealthState {
  overallScore: number;
  totalMemories: number;
  capacityUsedMB: number;
  indexHealth: 'HEALTHY' | 'OPTIMIZING' | 'DEGRADED';
  duplicatesCount: number;
  staleCount: number;
  conflictsCount: number;
  unindexedCount: number;
  compressionRatio: string;
}

export interface MemoryConflict {
  id: string;
  memoryA: MemoryItem;
  memoryB: MemoryItem;
  reason: string;
  suggestedAction: 'KEEP_A' | 'KEEP_B' | 'MERGE';
}

export interface KnowledgeNode {
  id: string;
  label: string;
  category: string;
  color: string;
  memoryCount: number;
}

export interface KnowledgeEdge {
  id: string;
  source: string;
  target: string;
  label: string;
}
