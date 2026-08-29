export interface ProjectMap {
  readme: string;
  lessons: Array<{ id: string; title: string; category: string; duration: string; codeSample?: string; completed: boolean }>;
  examples: Array<{ id: string; title: string; file: string; runnable: boolean; command: string }>;
  codeSamples: Array<{ id: string; name: string; language: string; snippet: string }>;
  configuration: Record<string, string>;
  dependencies: string[];
  models: string[];
  tools: string[];
  tests: Array<{ id: string; name: string; type: string; status: 'PASS' | 'FAIL' | 'PENDING' }>;
  deployment: { localPs1: string; dockerfile?: string; ports: number[] };
}

export interface PipelineStage {
  step: string;
  title: string;
  status: 'COMPLETED' | 'RUNNING' | 'WARNING' | 'FAILED' | 'PENDING';
  durationMs?: number;
  log?: string;
  details?: string;
}

export interface SafeAnalysisResult {
  repoName: string;
  owner: string;
  license: string;
  primaryLanguage: string;
  framework: string;
  stars: number;
  lastUpdated: string;
  isEducational: boolean;
  projectMap: ProjectMap;
  dependencies: {
    python?: string;
    node?: string;
    dockerRequired: boolean;
    dbRequired: string;
  };
  hardwareRequirements: {
    minRamGB: number;
    recommendedRamGB: number;
    requiresGpu: boolean;
    minVramGB: number;
    storageGB: number;
  };
  securityPreflight: {
    score: number;
    promptInjectionRisk: 'LOW' | 'MEDIUM' | 'HIGH';
    fileAccess: 'READ_ONLY' | 'SCOPED' | 'UNRESTRICTED';
    shellExecution: boolean;
    networkAccess: boolean;
    details: string;
  };
  modelRequirements: {
    primaryLocal: string;
    cloudFallback: string;
    recommendedMode: 'LOCAL' | 'GEMINI FALLBACK' | 'AUTO';
  };
  environmentVars: Array<{ name: string; required: boolean; defaultValue?: string; isSecret: boolean }>;
  entryPoints: string[];
  ports: number[];
}

export interface CanvasNode {
  id: string;
  type: 'Input' | 'Planner' | 'Agent' | 'Model' | 'Tool' | 'RAG' | 'Memory' | 'MCP' | 'Verifier' | 'Human Approval' | 'Output';
  label: string;
  x: number;
  y: number;
  config: Record<string, any>;
  status?: 'idle' | 'running' | 'success' | 'error';
}

export interface CanvasConnection {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
}

export interface DebugTimelineItem {
  id: string;
  stage: 'Prompt' | 'Model' | 'Reasoning' | 'Tool Call' | 'Result' | 'Memory' | 'Next Action' | 'Response';
  title: string;
  summary: string;
  latencyMs: number;
  modelUsed?: string;
  input?: string;
  output?: string;
  timestamp: string;
}

export interface EvaluationMetric {
  metric: string;
  localQwenScore: string | number;
  geminiScore: string | number;
  verdict: string;
}
