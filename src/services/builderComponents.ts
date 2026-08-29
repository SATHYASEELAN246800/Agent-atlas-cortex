import type { ComponentItem } from '../types/agentBuilder';

export const BUILDER_COMPONENT_LIBRARY: ComponentItem[] = [
  // 1. START
  { id: 'start-trigger', category: 'START', name: 'Start Trigger', description: 'Entry point for agent execution workflow', iconName: 'Play', gradient: 'from-purple-600 to-indigo-600' },
  { id: 'user-request', category: 'START', name: 'User Request', description: 'Accepts natural language user input prompt', iconName: 'Terminal', gradient: 'from-purple-600 to-cyan-600' },
  { id: 'chat-input', category: 'START', name: 'Chat Input', description: 'Streamed conversational text input socket', iconName: 'MessageSquare', gradient: 'from-purple-600 to-blue-600' },
  { id: 'schedule', category: 'START', name: 'Cron Schedule', description: 'Triggers agent execution on automated timer', iconName: 'Clock', gradient: 'from-purple-600 to-pink-600' },
  { id: 'webhook', category: 'START', name: 'HTTP Webhook', description: 'Receives external POST payload triggers', iconName: 'Webhook', gradient: 'from-purple-600 to-amber-600' },

  // 2. AI
  { id: 'gemini-agent', category: 'AI', name: 'Gemini Agent', description: 'Google Gemini 1.5 Flash / Pro reasoning node', iconName: 'Sparkles', gradient: 'from-cyan-500 to-blue-600' },
  { id: 'ollama-agent', category: 'AI', name: 'Local Ollama Agent', description: '100% private local LLM inference node', iconName: 'Cpu', gradient: 'from-emerald-500 to-teal-600' },
  { id: 'qwen-vision', category: 'AI', name: 'Qwen2.5-VL Vision', description: 'Multimodal OCR and image reasoning model', iconName: 'Eye', gradient: 'from-pink-500 to-purple-600' },
  { id: 'model-router', category: 'AI', name: 'Intelligent Model Router', description: 'Auto-routes tasks between Gemini and Ollama', iconName: 'GitFork', gradient: 'from-amber-500 to-rose-600' },
  { id: 'react-planner', category: 'AI', name: 'ReAct Planner', description: 'Thought-Action-Observation reasoning loop', iconName: 'Brain', gradient: 'from-violet-500 to-cyan-500' },
  { id: 'summarizer', category: 'AI', name: 'Text Summarizer', description: 'Condenses documents into structured summaries', iconName: 'FileText', gradient: 'from-cyan-500 to-indigo-600' },

  // 3. LOGIC
  { id: 'if-condition', category: 'LOGIC', name: 'If / Else Branch', description: 'Conditional routing based on output state', iconName: 'GitBranch', gradient: 'from-amber-500 to-orange-600' },
  { id: 'loop-iterator', category: 'LOGIC', name: 'Loop / Parallel', description: 'Iterates over items or executes parallel steps', iconName: 'Repeat', gradient: 'from-blue-500 to-indigo-600' },
  { id: 'verifier', category: 'LOGIC', name: 'Output Verifier', description: 'Validates JSON schema and fact correctness', iconName: 'ShieldCheck', gradient: 'from-emerald-500 to-cyan-600' },

  // 4. TOOLS
  { id: 'github-tool', category: 'TOOLS', name: 'GitHub Analyzer', description: 'Inspects repos, READMEs, and dependencies', iconName: 'GitBranch', gradient: 'from-orange-500 to-amber-600' },
  { id: 'web-search', category: 'TOOLS', name: 'Brave / Web Search', description: 'Live Internet search engine tool', iconName: 'Globe', gradient: 'from-blue-500 to-cyan-500' },
  { id: 'browser-tool', category: 'TOOLS', name: 'Headless Browser', description: 'Automates DOM navigation and screenshot QA', iconName: 'Monitor', gradient: 'from-purple-500 to-pink-500' },
  { id: 'python-repl', category: 'TOOLS', name: 'Python Interpreter', description: 'Executes Python 3.11 code blocks in sandbox', iconName: 'Code', gradient: 'from-emerald-500 to-lime-600' },

  // 5. DATA
  { id: 'file-reader', category: 'DATA', name: 'File Reader', description: 'Parses local PDF, Markdown, CSV, and JSON', iconName: 'Folder', gradient: 'from-cyan-500 to-blue-500' },
  { id: 'db-query', category: 'DATA', name: 'Database Query', description: 'Executes SQLite / PostgreSQL SQL queries', iconName: 'Database', gradient: 'from-indigo-500 to-purple-600' },

  // 6. MEMORY
  { id: 'chroma-memory', category: 'MEMORY', name: 'ChromaDB Vector Store', description: 'Long-term semantic memory retrieval bank', iconName: 'HardDrive', gradient: 'from-cyan-500 to-emerald-500' },
  { id: 'session-memory', category: 'MEMORY', name: 'Session Memory', description: 'Short-term chat context window cache', iconName: 'Layers', gradient: 'from-blue-500 to-teal-500' },

  // 7. RAG
  { id: 'rag-pipeline', category: 'RAG', name: 'RAG Retriever', description: 'Docs -> Loader -> Chunk -> Embed -> Retrieve', iconName: 'Sparkles', gradient: 'from-teal-500 to-cyan-600' },

  // 8. MCP
  { id: 'mcp-filesystem', category: 'MCP', name: 'MCP Filesystem Server', description: 'Standardized Model Context Protocol FS tool', iconName: 'Server', gradient: 'from-purple-600 to-indigo-600' },
  { id: 'mcp-github', category: 'MCP', name: 'MCP GitHub Server', description: 'Model Context Protocol GitHub API server', iconName: 'Server', gradient: 'from-purple-600 to-pink-600' },

  // 9. SKILLS
  { id: 'pixijs-skill', category: 'SKILLS', name: 'PixiJS Render Skill', description: 'Canvas 2D/3D Web Worker rendering skill', iconName: 'Zap', gradient: 'from-amber-500 to-pink-500' },
  { id: 'ocr-skill', category: 'SKILLS', name: 'OCR Vision Skill', description: 'Extracts tabular text from image scans', iconName: 'Eye', gradient: 'from-pink-500 to-rose-600' },

  // 10. CODE
  { id: 'custom-code', category: 'CODE', name: 'Custom JS / TS Tool', description: 'Low-code custom JavaScript node', iconName: 'Code', gradient: 'from-blue-600 to-cyan-500' },

  // 11. HUMAN
  { id: 'human-approval', category: 'HUMAN', name: 'Human Approval Gate', description: 'Pauses workflow for user confirmation', iconName: 'UserCheck', gradient: 'from-amber-500 to-emerald-500' },

  // 12. SECURITY
  { id: 'ring-guard', category: 'SECURITY', name: 'Privilege Ring 0-3 Guard', description: 'Enforces execution sandbox permissions', iconName: 'ShieldCheck', gradient: 'from-red-500 to-orange-500' },

  // 13. TESTING
  { id: 'unit-test', category: 'TESTING', name: 'Agent Assertion Test', description: 'Verifies agent output quality and accuracy', iconName: 'CheckCircle2', gradient: 'from-blue-500 to-cyan-500' },

  // 14. OUTPUT
  { id: 'final-response', category: 'OUTPUT', name: 'Final Markdown Response', description: 'Formats output answer for client display', iconName: 'CheckCircle2', gradient: 'from-emerald-500 to-cyan-500' },
];
