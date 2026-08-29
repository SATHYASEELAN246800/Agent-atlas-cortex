import React, { useState, useEffect } from 'react';
import type { AgentItem } from '../../types';
import type { BuilderNode, BuilderConnection, AgentConfig, LogEvent, ComponentItem } from '../../types/agentBuilder';
import { BuilderHeaderToolbar } from '../agentBuilder/BuilderHeaderToolbar';
import { BuilderComponentLibrary } from '../agentBuilder/BuilderComponentLibrary';
import { BuilderCanvas } from '../agentBuilder/BuilderCanvas';
import { BuilderRightPanel } from '../agentBuilder/BuilderRightPanel';
import { BuilderBottomConsole } from '../agentBuilder/BuilderBottomConsole';
import { BuilderLowCodePanel } from '../agentBuilder/BuilderLowCodePanel';
import { BuilderTemplatesModal } from '../agentBuilder/BuilderTemplatesModal';
import { ProviderRegistry } from '../../services/providerRegistry';

interface AgentBuilderTabProps {
  agents?: AgentItem[];
  onSaveAgent?: (ag: AgentItem) => void;
  onRunTerminalCmd?: (cmd: string) => void;
}

export const AgentBuilderTab: React.FC<AgentBuilderTabProps> = ({ onSaveAgent, onRunTerminalCmd }) => {
  const [editorMode, setEditorMode] = useState<'NO-CODE' | 'LOW-CODE'>('NO-CODE');
  const [isRunning, setIsRunning] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);

  const [providerStatus, setProviderStatus] = useState({
    geminiConnected: true,
    ollamaConnected: true,
    qwenAvailable: true,
  });

  useEffect(() => {
    ProviderRegistry.getStatus().then(setProviderStatus);
  }, []);

  // Central Agent Configuration State
  const [config, setConfig] = useState<AgentConfig>({
    id: 'ag-open-source-researcher',
    name: 'Open Source Research Agent',
    description: 'Autonomous research agent that inspects GitHub repos, tests hardware fit, and generates setup scripts.',
    role: 'Autonomous Open-Source AI Project Researcher',
    goal: 'Inspect GitHub repositories, verify local hardware fit (RAM/VRAM), run security preflights, and generate setup scripts.',
    avatarBg: 'linear-gradient(135deg, #a855f7, #06b6d4)',
    systemPrompt:
      'You are an autonomous AI research assistant. Your mission is to analyze open-source AI projects, verify local hardware fit, execute safe terminal setup commands, and summarize findings with 100% precision.',
    primaryModel: 'Gemini 1.5 Flash',
    fallbackModel: 'Qwen2.5-VL 7B Q4_K_M',
    routingMode: 'Automatic',
    temperature: 0.2,
    maxTokens: 4096,
    contextWindow: 128000,
    privilegeRing: 'Ring 1',
    memoryTypes: {
      shortTerm: true,
      longTerm: true,
      semantic: true,
      episodic: true,
      project: true,
    },
    enabledTools: ['GitHub Analyzer', 'Brave Web Search', 'Python Interpreter', 'Hardware Fit Inspector'],
    enabledSkills: ['OCR Vision Skill', 'RAG Indexer Skill'],
    enabledMcpServers: ['MCP Filesystem Server', 'MCP GitHub Server'],
    securityProfile: {
      fileAccess: 'SCOPED',
      shellExecution: 'ASK',
      networkAccess: true,
      secretAccess: false,
    },
  });

  // Visual Graph Nodes State (Preloaded Initial Demo Agent Workflow)
  const [nodes, setNodes] = useState<BuilderNode[]>([
    {
      id: 'node-start',
      type: 'user-request',
      category: 'START',
      label: 'User Request',
      sublabel: 'Prompt: Find local RAG agent',
      x: 0,
      y: 0,
      state: 'SUCCESS',
      config: {},
    },
    {
      id: 'node-planner',
      type: 'react-planner',
      category: 'AI',
      label: 'ReAct Planner',
      sublabel: 'Strategy: 4-step research loop',
      x: 220,
      y: 0,
      state: 'SUCCESS',
      config: { model: 'Gemini 1.5' },
    },
    {
      id: 'node-github',
      type: 'github-tool',
      category: 'TOOLS',
      label: 'GitHub Analyzer',
      sublabel: 'Querying repo README & stars',
      x: 440,
      y: 0,
      state: 'SUCCESS',
      config: {},
    },
    {
      id: 'node-hwfit',
      type: 'ollama-agent',
      category: 'AI',
      label: 'Hardware Fit ("Can I Run This?")',
      sublabel: 'Fitment Score: 96% EXCELLENT',
      x: 660,
      y: 0,
      state: 'SUCCESS',
      config: { model: 'Qwen2.5-VL 7B' },
    },
    {
      id: 'node-ring',
      type: 'ring-guard',
      category: 'SECURITY',
      label: 'Privilege Ring 1 Guard',
      sublabel: 'Enforcing sandbox policy',
      x: 0,
      y: 160,
      state: 'SUCCESS',
      config: {},
    },
    {
      id: 'node-central',
      type: 'gemini-agent',
      category: 'AI',
      label: '✦ Open Source Research Agent',
      sublabel: 'Synthesizing output & setup plan',
      x: 220,
      y: 160,
      state: 'SUCCESS',
      config: { model: 'Gemini 1.5 Flash' },
      isCentralAgent: true,
    },
    {
      id: 'node-output',
      type: 'final-response',
      category: 'OUTPUT',
      label: 'Final Response',
      sublabel: 'Markdown summary & .ps1 script',
      x: 440,
      y: 160,
      state: 'SUCCESS',
      config: {},
    },
  ]);

  const [connections, setConnections] = useState<BuilderConnection[]>([
    { id: 'c1', fromId: 'node-start', toId: 'node-planner' },
    { id: 'c2', fromId: 'node-planner', toId: 'node-github' },
    { id: 'c3', fromId: 'node-github', toId: 'node-hwfit' },
    { id: 'c4', fromId: 'node-hwfit', toId: 'node-ring' },
    { id: 'c5', fromId: 'node-ring', toId: 'node-central' },
    { id: 'c6', fromId: 'node-central', toId: 'node-output' },
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('node-central');

  // Logs State
  const [logs, setLogs] = useState<LogEvent[]>([
    { id: 'l1', timestamp: '12:15:01', level: 'INFO', step: 'START', message: 'Agent Builder initialized with Open Source Research Agent demo.' },
    { id: 'l2', timestamp: '12:15:02', level: 'INFO', step: 'PROVIDER', message: 'Gemini API Connected (Primary) • Ollama Qwen2.5-VL Active (Fallback).' },
    { id: 'l3', timestamp: '12:15:03', level: 'SECURITY', step: 'SANDBOX', message: 'Privilege Ring 1 Read-Only sandbox policy enforced.' },
  ]);

  const handleToggleRun = () => {
    setIsRunning(!isRunning);
    if (!isRunning) {
      setLogs((prev) => [
        ...prev,
        {
          id: `l-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          level: 'INFO',
          step: 'EXECUTION',
          message: 'Workflow execution started. Animating node data flow particles...',
          latencyMs: 45,
        },
      ]);

      // Update node states sequentially for execution animation
      nodes.forEach((n, idx) => {
        setTimeout(() => {
          setNodes((currentNodes) =>
            currentNodes.map((item) => (item.id === n.id ? { ...item, state: 'RUNNING' } : item))
          );
        }, idx * 400);

        setTimeout(() => {
          setNodes((currentNodes) =>
            currentNodes.map((item) => (item.id === n.id ? { ...item, state: 'SUCCESS' } : item))
          );
        }, idx * 400 + 350);
      });
    }
  };

  const handleAddNodeFromLibrary = (item: ComponentItem) => {
    const newNode: BuilderNode = {
      id: `node-${Date.now()}`,
      type: item.id,
      category: item.category,
      label: item.name,
      sublabel: item.description,
      x: 100 + (nodes.length % 3) * 200,
      y: 100 + Math.floor(nodes.length / 3) * 150,
      state: 'READY',
      config: { ...item.defaultConfig },
    };
    setNodes((prev) => [...prev, newNode]);
    setLogs((prev) => [
      ...prev,
      {
        id: `l-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        level: 'INFO',
        step: 'CANVAS',
        message: `Added component node "${item.name}" to canvas.`,
      },
    ]);
  };

  const handleDeleteNode = (id: string) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setConnections((prev) => prev.filter((c) => c.fromId !== id && c.toId !== id));
  };

  const handleDuplicateNode = (id: string) => {
    const target = nodes.find((n) => n.id === id);
    if (!target) return;
    const duplicated: BuilderNode = {
      ...target,
      id: `node-${Date.now()}`,
      label: `${target.label} (Copy)`,
      x: target.x + 40,
      y: target.y + 40,
      isCentralAgent: false,
    };
    setNodes((prev) => [...prev, duplicated]);
  };

  const handleGenerateWorkflowFromCopilot = (prompt: string) => {
    setLogs((prev) => [
      ...prev,
      {
        id: `l-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        level: 'INFO',
        step: 'COPILOT',
        message: `Gemini AI Copilot created visual workflow graph for prompt: "${prompt.substring(0, 40)}..."`,
      },
    ]);
  };

  const handleSave = () => {
    if (onSaveAgent) {
      const agItem: AgentItem = {
        id: config.id,
        name: config.name,
        type: 'Autonomous Agent Graph',
        framework: 'AgentAtlas Cortex Runtime',
        status: 'Running',
        model: config.primaryModel,
        lastActive: 'Just now',
        ring: config.privilegeRing,
        skillsCount: config.enabledSkills.length,
        memorySize: '1.4 GB',
        avatarBg: config.avatarBg,
      };
      onSaveAgent(agItem);
    }
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 text-left pb-12">
      {/* 1. IDE Header Toolbar */}
      <BuilderHeaderToolbar
        config={config}
        onChangeConfig={(upd) => setConfig((prev) => ({ ...prev, ...upd }))}
        editorMode={editorMode}
        onChangeEditorMode={setEditorMode}
        isRunning={isRunning}
        onToggleRun={handleToggleRun}
        onOpenCopilot={() => {}}
        onOpenTemplates={() => setIsTemplatesOpen(true)}
        onExport={() => setEditorMode('LOW-CODE')}
        onDeploy={handleSave}
        onSave={handleSave}
        saveSuccess={saveSuccess}
        providerStatus={providerStatus}
      />

      {/* 2. Main Workspace Layout */}
      {editorMode === 'NO-CODE' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[620px]">
          {/* Left Component Library (3 Cols) */}
          <div className="lg:col-span-3">
            <BuilderComponentLibrary onAddNodeToCanvas={handleAddNodeFromLibrary} />
          </div>

          {/* Center Visual Canvas (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <BuilderCanvas
              nodes={nodes}
              connections={connections}
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
              onDeleteNode={handleDeleteNode}
              onDuplicateNode={handleDuplicateNode}
              isRunning={isRunning}
            />
          </div>

          {/* Right Configuration Inspector & AI Copilot (3 Cols) */}
          <div className="lg:col-span-3">
            <BuilderRightPanel
              config={config}
              onChangeConfig={(upd) => setConfig((prev) => ({ ...prev, ...upd }))}
              onGenerateWorkflowFromCopilot={handleGenerateWorkflowFromCopilot}
            />
          </div>
        </div>
      ) : (
        /* LOW-CODE Mode Panel */
        <BuilderLowCodePanel config={config} />
      )}

      {/* 3. Bottom Execution Console */}
      <BuilderBottomConsole logs={logs} onOpenTerminalCmd={onRunTerminalCmd} />

      {/* 4. Templates Catalog Modal */}
      <BuilderTemplatesModal
        isOpen={isTemplatesOpen}
        onClose={() => setIsTemplatesOpen(false)}
        onSelectTemplate={(tplName) => {
          setConfig((prev) => ({ ...prev, name: tplName }));
          setLogs((prev) => [
            ...prev,
            {
              id: `l-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString(),
              level: 'INFO',
              step: 'TEMPLATE',
              message: `Loaded preset template "${tplName}" into Agent Builder.`,
            },
          ]);
        }}
      />
    </div>
  );
};
