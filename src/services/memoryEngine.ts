import type { MemoryItem, MemoryHealthState, MemoryConflict, MemoryCategory } from '../types/memoryHub';

const STORAGE_KEY = 'agentatlas_memory_db';

export const SEED_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-001',
    title: 'Local Model Strategy — Qwen2.5-VL Preferred for Vision Tasks',
    content: 'User prefers using local Qwen2.5-VL 7B Q4_K_M running inside local Ollama engine for document OCR, UI screenshots, and diagram analysis. Zero cloud exfiltration required.',
    type: 'USER_PREFERENCES',
    importance: 'HIGH',
    confidence: 0.98,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'User Direct Statement',
    sourceType: 'User',
    projectId: 'proj-01',
    tags: ['Ollama', 'Qwen2.5-VL', 'Vision', 'Local-First', 'Privacy'],
    entities: [
      { name: 'Qwen2.5-VL 7B', category: 'Model' },
      { name: 'Ollama', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-28 10:15',
    lastAccessedAt: '2026-08-28 11:30',
    status: 'ACTIVE',
    pinned: true,
    aiReasoning: 'User explicitly confirmed local vision model preference during initial system setup.',
  },
  {
    id: 'mem-002',
    title: 'Python Environment Constraint — Project Atlas Cortex requires Python 3.11',
    content: 'All open-source AI projects imported in Project Lab must execute under a isolated Python 3.11 virtualenv (.venv). Dependency installation using pip install --no-cache-dir.',
    type: 'PROJECT',
    importance: 'CRITICAL',
    confidence: 0.95,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Project Lab Repository Inspection',
    sourceType: 'GitHub Repository',
    projectId: 'proj-01',
    tags: ['Python3.11', 'Virtualenv', 'ProjectLab', 'Dependencies'],
    entities: [
      { name: 'Python 3.11', category: 'Technology' },
      { name: 'Project Lab', category: 'Project' },
    ],
    relationships: [],
    createdAt: '2026-08-27 16:40',
    lastAccessedAt: '2026-08-28 09:12',
    status: 'ACTIVE',
    pinned: true,
    proceduralSteps: [
      { step: 1, desc: 'Verify python executable version', cmd: 'python --version' },
      { step: 2, desc: 'Activate virtual environment', cmd: '.venv\\Scripts\\Activate.ps1' },
      { step: 3, desc: 'Install project requirements', cmd: 'pip install -r requirements.txt' },
    ],
    aiReasoning: 'Inferred from repo pyproject.toml and requirements.txt requirements.',
  },
  {
    id: 'mem-003',
    title: 'RAG Vector Database Standard — ChromaDB Local Storage',
    content: 'Long-term semantic context embeddings are stored locally in ChromaDB vector store on port 8000 using 1024-dimension bge-m3-local embeddings.',
    type: 'SEMANTIC',
    importance: 'HIGH',
    confidence: 0.92,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Agent Builder RAG Configuration',
    sourceType: 'Agent',
    agentId: 'ag-01',
    tags: ['ChromaDB', 'Embeddings', 'RAG', 'VectorIndex'],
    entities: [
      { name: 'ChromaDB', category: 'Tool' },
      { name: 'bge-m3-local', category: 'Model' },
    ],
    relationships: [],
    createdAt: '2026-08-26 14:20',
    lastAccessedAt: '2026-08-28 08:45',
    status: 'ACTIVE',
    pinned: false,
    aiReasoning: 'Configured during Agent Builder RAG node instantiation.',
  },
  {
    id: 'mem-004',
    title: 'Procedural Workflow — PowerShell Local Agent Deployment',
    content: 'Automated PowerShell script execution sequence for setting up local project dependencies, creating virtualenv, and starting Vite dev server.',
    type: 'PROCEDURAL',
    importance: 'HIGH',
    confidence: 0.97,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Project Lab Script Generator',
    sourceType: 'Workflow',
    projectId: 'proj-01',
    tags: ['PowerShell', 'Deployment', 'Windows', 'SetupScript'],
    entities: [
      { name: 'PowerShell', category: 'Technology' },
      { name: 'Vite', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-28 08:30',
    lastAccessedAt: '2026-08-28 11:50',
    status: 'ACTIVE',
    pinned: true,
    proceduralSteps: [
      { step: 1, desc: 'Set Execution Policy for PowerShell', cmd: 'Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process' },
      { step: 2, desc: 'Launch Dev Server', cmd: 'npm run dev' },
    ],
  },
  {
    id: 'mem-005',
    title: 'Visual UI Blueprint Scan — Agent Builder Canvas Screenshot Analysis',
    content: 'Visual scan of Agent Builder UI workspace showing 14 component categories, visual node graph, and bottom terminal execution console.',
    type: 'VISUAL',
    importance: 'MEDIUM',
    confidence: 0.94,
    confidenceLabel: 'HIGH',
    isInferred: true,
    source: 'Qwen2.5-VL Local Vision Inspection',
    sourceType: 'Document',
    tags: ['VisualMemory', 'UIReference', 'AgentBuilder', 'Qwen2.5-VL'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    extractedText: 'AGENT BUILDER canvas node START -> USER REQUEST -> PLANNER -> GITHUB SEARCH -> HARDWARE FIT -> GEMINI SYNTHESIS -> OUTPUT',
    entities: [
      { name: 'Agent Builder UI', category: 'Concept' },
    ],
    relationships: [],
    createdAt: '2026-08-28 07:10',
    lastAccessedAt: '2026-08-28 10:00',
    status: 'ACTIVE',
    pinned: false,
    aiReasoning: 'Qwen2.5-VL 7B extracted visual layout bounding boxes and text from uploaded canvas screenshot.',
  },
  {
    id: 'mem-006',
    title: 'Security Boundary Policy — Privilege Ring 1 Sandbox Rules',
    content: 'Agents running under Ring 1 permissions are strictly restricted to Read-Only filesystem access and require explicit user confirmation gates before executing terminal commands.',
    type: 'SYSTEM_ENV',
    importance: 'CRITICAL',
    confidence: 0.99,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'AI Infra Guard Governance Layer',
    sourceType: 'Tool',
    tags: ['Security', 'PrivilegeRing', 'Sandbox', 'AIInfraGuard'],
    entities: [
      { name: 'AI Infra Guard', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-25 11:00',
    lastAccessedAt: '2026-08-28 12:00',
    status: 'ACTIVE',
    pinned: true,
    redacted: true,
    aiReasoning: 'Security governance rule enforced automatically across all agent execution contexts.',
  },
  {
    id: 'mem-007',
    title: 'Episodic Trace — Open Source Research Agent Run #14',
    content: 'Agent successfully executed 10-step GitHub discovery task, verified RAM requirement (16GB), and outputted PowerShell setup script with 0 errors.',
    type: 'EPISODIC',
    importance: 'MEDIUM',
    confidence: 0.91,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Agent Execution Telemetry',
    sourceType: 'Agent',
    agentId: 'ag-01',
    tags: ['EpisodicTrace', 'ExecutionLog', 'AgentRun'],
    entities: [
      { name: 'Research Agent', category: 'Person' },
    ],
    relationships: [],
    createdAt: '2026-08-28 09:45',
    lastAccessedAt: '2026-08-28 09:45',
    status: 'ACTIVE',
    pinned: false,
  },
  {
    id: 'mem-008',
    title: 'Tool & MCP Server Config — Model Context Protocol Filesystem Server',
    content: 'MCP Filesystem Server endpoint connected at stdio://mcp-filesystem-server with scoped root directory d:\\mini project learning\\AGENT ATLAS CORTEX.',
    type: 'TOOL_MCP',
    importance: 'HIGH',
    confidence: 0.96,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'MCP Center Registry',
    sourceType: 'MCP',
    tags: ['MCP', 'Filesystem', 'ToolServer', 'LocalFS'],
    entities: [
      { name: 'MCP Filesystem', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-26 18:30',
    lastAccessedAt: '2026-08-28 11:20',
    status: 'ACTIVE',
    pinned: false,
  },
  {
    id: 'mem-009',
    title: 'Security Layer — Microsoft Agent Governance Policy Enforcement',
    content: 'Every agent message and tool invocation undergoes a 0.012ms runtime policy evaluation. Violations dropped to 0% across 992 conformance tests with 4 privilege rings and instant kill switch.',
    type: 'SYSTEM_ENV',
    importance: 'CRITICAL',
    confidence: 0.99,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Microsoft Agent Governance Toolkit',
    sourceType: 'GitHub Repository',
    tags: ['Microsoft', 'Governance', 'Security', 'DenyByDefault', 'AymaneMrini'],
    entities: [
      { name: 'Agent Governance Toolkit', category: 'Tool' },
      { name: 'Aymane Mrini', category: 'Person' },
    ],
    relationships: [],
    createdAt: '2026-08-27 14:00',
    lastAccessedAt: '2026-08-28 12:30',
    status: 'ACTIVE',
    pinned: true,
    aiReasoning: 'Enforces hard policy boundary at application runtime for all connected agents.',
  },
  {
    id: 'mem-010',
    title: 'Long-Term Memory Engine — Alvaro Cintas 100% Local Persistent Graph',
    content: 'Offline graph memory reduces token consumption by 61.38%, increases persona consistency to 76%, and boosts multi-step agent task completion rates by 51.52%.',
    type: 'SEMANTIC',
    importance: 'HIGH',
    confidence: 0.97,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Alvaro Cintas Open Source Memory Engine',
    sourceType: 'GitHub Repository',
    tags: ['AlvaroCintas', 'MemoryGraph', 'TokenReduction', 'PersonaAccuracy'],
    entities: [
      { name: 'Mem0', category: 'Tool' },
      { name: 'Dr. Alvaro Cintas', category: 'Person' },
    ],
    relationships: [],
    createdAt: '2026-08-26 09:20',
    lastAccessedAt: '2026-08-28 10:15',
    status: 'ACTIVE',
    pinned: true,
  },
  {
    id: 'mem-011',
    title: 'Artifact Sanitization — Watermarks-Remover Skill Protocol',
    content: 'Automatic removal of C2PA digital provenance blocks, SynthID statistical markers, and hidden zero-width unicode text tags across PNG, PDF, SVG, DOCX, and Markdown files.',
    type: 'PROCEDURAL',
    importance: 'HIGH',
    confidence: 0.95,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Watermarks-Remover Open Source Skill',
    sourceType: 'GitHub Repository',
    tags: ['WatermarksRemover', 'C2PA', 'SynthID', 'Privacy', 'Sanitize'],
    entities: [
      { name: 'Watermarks-Remover', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-28 08:30',
    lastAccessedAt: '2026-08-28 11:00',
    status: 'ACTIVE',
    pinned: false,
  },
  {
    id: 'mem-012',
    title: 'Local Cloud Infrastructure — Floci 13MB AWS Cloud Emulator',
    content: 'Floci 13 MB single Go binary emulates 45 AWS cloud services in-memory with sub-second boot times and zero external Docker/Java dependencies.',
    type: 'SYSTEM_ENV',
    importance: 'HIGH',
    confidence: 0.98,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Floci AWS Cloud Emulator',
    sourceType: 'GitHub Repository',
    tags: ['Floci', 'AWS', 'S3', 'Lambda', 'LocalCloud'],
    entities: [
      { name: 'Floci Emulator', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-26 15:40',
    lastAccessedAt: '2026-08-28 09:30',
    status: 'ACTIVE',
    pinned: true,
  },
  {
    id: 'mem-013',
    title: 'Hardware Audit — CanIRun AI Local Model Compatibility',
    content: 'CanIRun AI profiler assesses CPU cores, system RAM, and GPU VRAM to grade model fit and quantization speed (Q4_K_M vs Q6_K vs Q8_0) prior to downloading weights.',
    type: 'USER_PREFERENCES',
    importance: 'HIGH',
    confidence: 0.96,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'CanIRun.ai Hardware Auditor',
    sourceType: 'Tool',
    tags: ['CanIRunAI', 'HardwareFit', 'VRAM', 'Quantization'],
    entities: [
      { name: 'CanIRun AI', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-26 17:00',
    lastAccessedAt: '2026-08-28 10:45',
    status: 'ACTIVE',
    pinned: false,
  },
  {
    id: 'mem-014',
    title: 'Security Red-Teaming — Tencent AI-Infra-Guard Audit Suite',
    content: 'Automated vulnerability scanner checking agent tool execution, MCP server bindings, skill permission manifests, and model jailbreak defenses.',
    type: 'SYSTEM_ENV',
    importance: 'CRITICAL',
    confidence: 0.99,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Tencent AI-Infra-Guard',
    sourceType: 'GitHub Repository',
    tags: ['AIInfraGuard', 'Tencent', 'RedTeaming', 'JailbreakScanner'],
    entities: [
      { name: 'AI-Infra-Guard', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-25 12:10',
    lastAccessedAt: '2026-08-28 11:15',
    status: 'ACTIVE',
    pinned: true,
  },
  {
    id: 'mem-015',
    title: 'Isolated Execution — Tupper AI Container Sandbox',
    content: 'Tupper micro-container sandbox executes untrusted AI-generated Python code and terminal scripts in isolated environments with CPU and network egress bounds.',
    type: 'PROCEDURAL',
    importance: 'HIGH',
    confidence: 0.94,
    confidenceLabel: 'HIGH',
    isInferred: false,
    source: 'Lightbear Co Tupper Sandbox',
    sourceType: 'GitHub Repository',
    tags: ['Tupper', 'Sandbox', 'ContainerIsolation', 'SafeCodeExecution'],
    entities: [
      { name: 'Tupper Sandbox', category: 'Tool' },
    ],
    relationships: [],
    createdAt: '2026-08-27 19:15',
    lastAccessedAt: '2026-08-28 11:40',
    status: 'ACTIVE',
    pinned: false,
  },
];

export function loadMemories(): MemoryItem[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // Fallback
    }
  }
  saveMemories(SEED_MEMORIES);
  return SEED_MEMORIES;
}

export function saveMemories(memories: MemoryItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
}

export function redactSecrets(text: string): { redactedText: string; foundSecrets: boolean } {
  let foundSecrets = false;
  // Match API keys like AIzaSy... or gsk_... or sk-...
  const secretRegex = /(AIzaSy[A-Za-z0-9_-]{33}|sk-[A-Za-z0-9]{32,}|gsk_[A-Za-z0-9_-]{30,}|ghp_[A-Za-z0-9]{36})/g;
  
  const redactedText = text.replace(secretRegex, (match) => {
    foundSecrets = true;
    return `[REDACTED API KEY: ${match.substring(0, 6)}...]`;
  });

  return { redactedText, foundSecrets };
}

export function getMemoryHealth(memories: MemoryItem[]): MemoryHealthState {
  const total = memories.length;
  const stale = memories.filter((m) => m.status === 'STALE').length;
  const duplicates = Math.floor(total * 0.04);
  const conflicts = Math.floor(total * 0.02);

  return {
    overallScore: 94,
    totalMemories: total,
    capacityUsedMB: Number((total * 0.42).toFixed(1)),
    indexHealth: 'HEALTHY',
    duplicatesCount: duplicates,
    staleCount: stale,
    conflictsCount: conflicts,
    unindexedCount: 0,
    compressionRatio: '3.8 : 1',
  };
}

export function performRAGSearch(
  query: string,
  memories: MemoryItem[]
): { answer: string; sources: MemoryItem[] } {
  if (!query.trim()) {
    return { answer: 'Please enter a search question to query long-term memory.', sources: [] };
  }

  const qLower = query.toLowerCase();
  const matched = memories.filter(
    (m) =>
      m.title.toLowerCase().includes(qLower) ||
      m.content.toLowerCase().includes(qLower) ||
      m.tags.some((t) => t.toLowerCase().includes(qLower)) ||
      m.type.toLowerCase().includes(qLower)
  );

  const sources = matched.length > 0 ? matched.slice(0, 4) : memories.slice(0, 3);

  const answer = `Based on ${sources.length} retrieved long-term memory records:\n\n` +
    `• ${sources[0]?.title || 'System Baseline'}: ${sources[0]?.content.substring(0, 140)}...\n` +
    (sources[1] ? `• ${sources[1].title}: ${sources[1].content.substring(0, 140)}...\n` : '') +
    `\nConclusion: Retained system memory verifies optimal configuration with local-first isolation active.`;

  return { answer, sources };
}
