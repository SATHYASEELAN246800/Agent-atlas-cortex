export type ResourceCategory =
  | 'ALL'
  | 'AGENTS'
  | 'AI PROJECTS'
  | 'MODELS'
  | 'VISION MODELS'
  | 'LLM MODELS'
  | 'EMBEDDING MODELS'
  | 'RAG'
  | 'SKILLS'
  | 'MCP SERVERS'
  | 'TOOLS'
  | 'FRAMEWORKS'
  | 'WORKFLOWS'
  | 'DATASETS'
  | 'DOCUMENT AI'
  | 'OCR'
  | 'VOICE AI'
  | 'MULTIMODAL AI'
  | 'CODING AGENTS'
  | 'RESEARCH AGENTS'
  | 'DEEP RESEARCH'
  | 'AUTOMATION'
  | 'LOCAL AI'
  | 'LOCAL INFERENCE'
  | 'LOCAL CLOUD'
  | 'SECURITY'
  | 'AI EVALUATION'
  | 'OBSERVABILITY'
  | 'DEVELOPER TOOLS';

export interface SecurityCheck {
  promptInjectionRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  fileSystemAccess: 'NONE' | 'READ_ONLY' | 'READ_WRITE' | 'UNRESTRICTED';
  toolAbuseRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  dockerRequired: boolean;
  shellExecution: boolean;
  networkAccess: boolean;
  auditStatus: 'SAFE' | 'REVIEW' | 'HIGH RISK';
  details: string;
}

export interface HardwareRequirements {
  recommendedRamGB: number;
  minRamGB: number;
  recommendedVramGB: number;
  minVramGB: number;
  requiresGpu: boolean;
  diskGB: number;
}

export interface InstallationRecipe {
  os: 'Windows' | 'Linux' | 'macOS';
  prerequisites: string[];
  steps: string[];
  runCommand: string;
  fixCommands?: Record<string, string>;
}

export interface DiscoverResource {
  id: string;
  name: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: ResourceCategory;
  subcategories: string[];
  source: 'GitHub' | 'Hugging Face' | 'Ollama' | 'npm' | 'PyPI' | 'arXiv' | 'YouTube' | 'Local';
  sourceUrl: string;
  repositoryUrl: string;
  documentationUrl?: string;
  license: 'MIT' | 'Apache-2.0' | 'GPL-3.0' | 'BSD-3-Clause' | 'AGPL-3.0' | 'Proprietary';
  stars: number;
  forks: number;
  language: string;
  framework: string;
  version: string;
  releaseDate?: string;
  updatedAt: string;
  dependencies: string[];
  runtime: 'Python 3.11' | 'Node.js v20' | 'Docker' | 'Ollama' | 'Executable';
  models: string[];
  hardwareRequirements: HardwareRequirements;
  installationDifficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  localSupport: boolean;
  cloudSupport: boolean;
  mcpSupport: boolean;
  securityCheck: SecurityCheck;
  installationRecipe: InstallationRecipe;
  aiSummary: string;
  whyItMatters: string;
  whoShouldUseIt: string;
  provenance: {
    sourceDiscovered: string;
    verifiedAt: string;
    author: string;
  };
  tags: string[];
  fitScore?: number;
  fitVerdict?: 'YES' | 'LIKELY' | 'MARGINAL' | 'NO';
  fitReason?: string;
}

export interface QueryIntent {
  rawQuery: string;
  resourceTypes: ResourceCategory[];
  modality: 'all' | 'vision' | 'rag' | 'text' | 'voice' | 'coding';
  localOnly: boolean;
  hardwareFitPriority: boolean;
  dockerRequired?: boolean;
  licensePreference?: string;
  framework?: string;
  modelPreference?: string;
  explanation: string;
}

export interface ComparisonMatrixItem {
  resource: DiscoverResource;
  fitScore: number;
  verdict: string;
  ram: string;
  vram: string;
  gpu: string;
  license: string;
  difficulty: string;
  localSupport: boolean;
  mcpSupport: boolean;
  security: string;
}
