import React, { useState } from 'react';
import {
  Code,
  Layers,
  Terminal,
  Database,
  ShieldCheck,
  CheckCircle2,
  Camera,
  Bot,
  Plus,
} from 'lucide-react';
import type { ProjectItem } from '../../types';
import type { SafeAnalysisResult } from '../../types/projectLab';
import { analyzeProjectRepository } from '../../services/projectAnalyzer';

import { ProjectTopBar } from '../projectLab/ProjectTopBar';
import { ProjectOverviewView } from '../projectLab/ProjectOverviewView';
import { ProjectImportView } from '../projectLab/ProjectImportView';
import { ProjectBuilderView } from '../projectLab/ProjectBuilderView';
import { ProjectPipelineView } from '../projectLab/ProjectPipelineView';
import { ProjectRagMemoryView } from '../projectLab/ProjectRagMemoryView';
import { ProjectSandboxSecurityView } from '../projectLab/ProjectSandboxSecurityView';
import { ProjectTestEvalView } from '../projectLab/ProjectTestEvalView';
import { ProjectDebugSnapshotView } from '../projectLab/ProjectDebugSnapshotView';
import { ProjectCopilotDrawer } from '../projectLab/ProjectCopilotDrawer';

interface ProjectsTabProps {
  projects: ProjectItem[];
  onOpenSetupModal: (p: ProjectItem) => void;
  onRunTerminalCmd?: (cmd: string) => void;
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({ onRunTerminalCmd }) => {
  const [activeProject, setActiveProject] = useState<SafeAnalysisResult>(
    analyzeProjectRepository('https://github.com/microsoft/ai-agents-for-beginners')
  );

  const [activeSubTab, setActiveSubTab] = useState<
    'overview' | 'import' | 'builder' | 'pipeline' | 'rag' | 'security' | 'tests' | 'debug'
  >('overview');

  const [isCopilotOpen, setIsCopilotOpen] = useState(false);

  const handleRunTerminal = (cmd: string) => {
    if (onRunTerminalCmd) onRunTerminalCmd(cmd);
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Layers },
    { id: 'import', label: 'Import Project', icon: Plus },
    { id: 'builder', label: 'Visual Builder', icon: Code },
    { id: 'pipeline', label: 'Pipeline & Terminal', icon: Terminal },
    { id: 'rag', label: 'RAG & Memory', icon: Database },
    { id: 'security', label: 'Sandbox & Cloud', icon: ShieldCheck },
    { id: 'tests', label: 'Tests & Eval', icon: CheckCircle2 },
    { id: 'debug', label: 'Debug & Snapshots', icon: Camera },
  ];

  return (
    <div className="flex h-full min-h-[calc(100vh-100px)] relative overflow-hidden text-left font-sans">
      {/* Central Project Lab Workspace */}
      <div className="flex-1 space-y-6 overflow-y-auto pr-2">
        {/* Active Project Header Top Bar */}
        <ProjectTopBar
          analysis={activeProject}
          onRunProject={() => handleRunTerminal(activeProject.projectMap.deployment.localPs1)}
          onBuildProject={() => setActiveSubTab('builder')}
          onTestProject={() => setActiveSubTab('tests')}
          onOpenTerminal={() => handleRunTerminal(`cd ${activeProject.repoName}`)}
          onSaveSnapshot={() => setActiveSubTab('debug')}
        />

        {/* Project Lab Sub-Navigation Header Bar */}
        <div className="glass-card p-3 border-purple-500/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1">
            {navItems.map((item) => {
              const IconC = item.icon;
              const isActive = activeSubTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSubTab(item.id as any)}
                  className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                      : 'bg-gray-950 text-gray-400 border border-gray-800 hover:text-white'
                  }`}
                >
                  <IconC className="w-3.5 h-3.5" /> {item.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setIsCopilotOpen(!isCopilotOpen)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 shrink-0 ${
              isCopilotOpen
                ? 'bg-purple-950 border-purple-400 text-purple-200'
                : 'bg-gray-900 border-gray-800 text-cyan-400 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4" /> Lab Copilot
          </button>
        </div>

        {/* View Component Switcher */}
        {activeSubTab === 'overview' && (
          <ProjectOverviewView
            analysis={activeProject}
            onNavigateTab={(t) => setActiveSubTab(t as any)}
            onOpenTerminalCmd={handleRunTerminal}
          />
        )}

        {activeSubTab === 'import' && (
          <ProjectImportView
            onSelectProject={(res) => {
              setActiveProject(res);
              setActiveSubTab('overview');
            }}
            onOpenTerminalCmd={handleRunTerminal}
          />
        )}

        {activeSubTab === 'builder' && <ProjectBuilderView />}

        {activeSubTab === 'pipeline' && (
          <ProjectPipelineView analysis={activeProject} onRunTerminalCmd={handleRunTerminal} />
        )}

        {activeSubTab === 'rag' && <ProjectRagMemoryView />}

        {activeSubTab === 'security' && <ProjectSandboxSecurityView analysis={activeProject} />}

        {activeSubTab === 'tests' && <ProjectTestEvalView />}

        {activeSubTab === 'debug' && <ProjectDebugSnapshotView />}
      </div>

      {/* Contextual AI Copilot Drawer */}
      <ProjectCopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        analysis={activeProject}
        onRunTerminalCmd={handleRunTerminal}
      />
    </div>
  );
};
