import React, { useState } from 'react';
import {
  X,
  Star,
  ExternalLink,
  Cpu,
  ShieldCheck,
  Terminal,
  Layers,
  Copy,
  Check,
  Sparkles,
  Zap,
  Lock,
  Code,
  FileText,
  AlertTriangle,
  ChevronRight,
  Bot,
} from 'lucide-react';
import type { DiscoverResource } from '../../types/discover';
import { detectExtendedHardware, evaluateResourceHardwareFit } from '../../services/hardwareEngine';

interface ResourceDetailModalProps {
  resource: DiscoverResource | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenInstaller: (r: DiscoverResource) => void;
  onRunTerminalCmd: (cmd: string) => void;
  onImportAsAgent?: (r: DiscoverResource) => void;
  onBuildProject?: (r: DiscoverResource) => void;
}

export const ResourceDetailModal: React.FC<ResourceDetailModalProps> = ({
  resource,
  isOpen,
  onClose,
  onOpenInstaller,
  onRunTerminalCmd,
  onImportAsAgent,
  onBuildProject,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'hardware' | 'install' | 'security' | 'convert'>('overview');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [osTab, setOsTab] = useState<'Windows' | 'Linux' | 'macOS'>('Windows');

  if (!isOpen || !resource) return null;

  const hw = detectExtendedHardware();
  const compat = evaluateResourceHardwareFit(resource, hw);

  const handleCopyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-card max-w-4xl w-full border-purple-500/30 overflow-hidden shadow-2xl flex flex-col max-h-[92vh] text-left">
        {/* Top Header */}
        <div className="p-6 border-b border-gray-800 bg-[#070914] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 p-[2px] shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center font-extrabold text-cyan-400 text-lg">
                {resource.name.substring(0, 2).toUpperCase()}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-bold">
                  {resource.category}
                </span>
                <span className="px-2 py-0.5 rounded bg-gray-900 text-gray-300 text-[10px] font-mono border border-gray-800">
                  {resource.license}
                </span>
                <span className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {resource.stars.toLocaleString()}
                </span>
              </div>
              <h1 className="text-xl font-black text-white mt-1 hover:text-cyan-300 transition-colors">
                {resource.title}
              </h1>
              <p className="text-xs text-gray-400 mt-0.5 max-w-2xl">{resource.description}</p>
            </div>
          </div>

          {/* Quick Header CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={resource.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5 text-xs font-semibold"
            >
              <ExternalLink className="w-4 h-4" /> GitHub
            </a>
            <button
              onClick={() => onOpenInstaller(resource)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" /> 1-Click Install
            </button>
            <button onClick={onClose} className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 border-b border-gray-800 bg-[#090c19] flex items-center gap-6 text-xs font-bold overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview & AI Summary', icon: FileText },
            { id: 'hardware', label: 'Hardware Fit & Compatibility', icon: Cpu },
            { id: 'install', label: 'Terminal & Install Recipe', icon: Terminal },
            { id: 'security', label: 'Security & Audit', icon: ShieldCheck },
            { id: 'convert', label: 'Export to Ecosystem', icon: Layers },
          ].map((t) => {
            const IconC = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`py-3.5 flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'border-cyan-400 text-cyan-300'
                    : 'border-transparent text-gray-400 hover:text-gray-200'
                }`}
              >
                <IconC className="w-4 h-4" /> {t.label}
              </button>
            );
          })}
        </div>

        {/* Modal Tab Contents */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* AI Summary Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/60 to-cyan-950/60 border border-purple-500/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                  <Sparkles className="w-4 h-4" /> AI RESOURCE SUMMARY &amp; ARCHITECTURE
                </div>
                <p className="text-xs text-purple-100 leading-relaxed font-sans">{resource.aiSummary}</p>
              </div>

              {/* Long Description */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-wider">Detailed Specification</h3>
                <p className="text-xs text-gray-300 leading-relaxed font-sans bg-gray-950/60 p-4 rounded-xl border border-gray-800">
                  {resource.longDescription}
                </p>
              </div>

              {/* Key Highlights Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-gray-950/60 border border-gray-800 space-y-1">
                  <div className="text-[11px] font-bold text-gray-400">WHY THIS MATTERS</div>
                  <p className="text-xs text-gray-300">{resource.whyItMatters}</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-950/60 border border-gray-800 space-y-1">
                  <div className="text-[11px] font-bold text-gray-400">TARGET AUDIENCE</div>
                  <p className="text-xs text-gray-300">{resource.whoShouldUseIt}</p>
                </div>
              </div>

              {/* Metadata Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                  <div className="text-gray-500 text-[10px]">FRAMEWORK</div>
                  <div className="text-white font-bold truncate">{resource.framework}</div>
                </div>
                <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                  <div className="text-gray-500 text-[10px]">RUNTIME</div>
                  <div className="text-cyan-400 font-bold">{resource.runtime}</div>
                </div>
                <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                  <div className="text-gray-500 text-[10px]">MODELS</div>
                  <div className="text-purple-300 font-bold truncate">{resource.models.join(', ')}</div>
                </div>
                <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                  <div className="text-gray-500 text-[10px]">LAST UPDATED</div>
                  <div className="text-emerald-400 font-bold">{resource.updatedAt}</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HARDWARE FIT ("CAN I RUN THIS?") */}
          {activeTab === 'hardware' && (
            <div className="space-y-6">
              {/* Verdict Header Banner */}
              <div className="p-5 rounded-2xl bg-gray-950/80 border border-purple-500/30 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-gray-400">CAN I RUN THIS ON MY LAPTOP?</div>
                  <div className="text-xl font-black text-white mt-1 flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: compat.badgeColor + '25', color: compat.badgeColor, border: `1px solid ${compat.badgeColor}50` }}>
                      {compat.verdict} ({compat.fitScore}% COMPATIBILITY)
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{compat.speedEstimate}</p>
                </div>
                <div className="w-20 h-20 rounded-full border-4 border-purple-500/40 flex flex-col items-center justify-center font-black text-cyan-400 text-lg">
                  {compat.fitScore}%
                </div>
              </div>

              {/* Hardware Requirements Matrix */}
              <div className="space-y-3">
                <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-wider">Hardware Evaluation Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-800 flex justify-between items-center">
                    <span className="text-gray-400">System RAM:</span>
                    <span className="font-bold text-white">{hw.totalRamGB}GB ({resource.hardwareRequirements.minRamGB}GB minimum required)</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-800 flex justify-between items-center">
                    <span className="text-gray-400">VRAM / GPU:</span>
                    <span className="font-bold text-cyan-400">{hw.gpuName} ({hw.vramGB}GB VRAM)</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-800 flex justify-between items-center">
                    <span className="text-gray-400">Disk Space Needed:</span>
                    <span className="font-bold text-emerald-400">{resource.hardwareRequirements.diskGB}GB Free Storage</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-800 flex justify-between items-center">
                    <span className="text-gray-400">Docker Dependency:</span>
                    <span className="font-bold text-purple-300">{resource.securityCheck.dockerRequired ? 'Required' : 'Not Required (Native)'}</span>
                  </div>
                </div>
              </div>

              {/* Reasons & Warnings */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-wider">System Analysis Observations</h3>
                {compat.reasons.map((r, i) => (
                  <div key={i} className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0 text-emerald-400" /> {r}
                  </div>
                ))}
                {compat.warnings.map((w, i) => (
                  <div key={i} className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" /> {w}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: INSTALLATION & TERMINAL RECIPE */}
          {activeTab === 'install' && (
            <div className="space-y-6">
              {/* OS Selector Tabs */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {(['Windows', 'Linux', 'macOS'] as const).map((os) => (
                    <button
                      key={os}
                      onClick={() => setOsTab(os)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        osTab === os
                          ? 'bg-purple-600 text-white shadow-md'
                          : 'bg-gray-900 text-gray-400 border border-gray-800 hover:text-white'
                      }`}
                    >
                      {os}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handleCopyCommand(resource.installationRecipe.steps.join('\n'))}
                  className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-xs font-bold text-gray-300 hover:text-white flex items-center gap-1.5"
                >
                  {copiedCmd ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedCmd ? 'Copied Recipe!' : 'Copy Recipe'}
                </button>
              </div>

              {/* Prerequisites Checklist */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-wider">Prerequisites</h3>
                <div className="flex items-center gap-2 flex-wrap">
                  {resource.installationRecipe.prerequisites.map((p, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-gray-950 border border-gray-800 text-xs text-cyan-300 font-mono">
                      ✓ {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Commands */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-wider">Terminal Script Recipe ({osTab})</h3>
                <div className="p-4 rounded-xl bg-black border border-gray-800 font-mono text-xs text-purple-200 space-y-2">
                  {resource.installationRecipe.steps.map((step, idx) => (
                    <div key={idx} className="flex items-center justify-between hover:bg-gray-900/60 p-1 rounded">
                      <span className="text-gray-300">
                        <span className="text-cyan-500 font-bold">$</span> {step}
                      </span>
                      <button
                        onClick={() => onRunTerminalCmd(step)}
                        className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        <Terminal className="w-3 h-3" /> Execute
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fix Suggestions if Common Failures */}
              {resource.installationRecipe.fixCommands && (
                <div className="p-4 rounded-xl bg-gray-950/60 border border-amber-500/20 space-y-2">
                  <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> COMMON INSTALLATION FAILURES &amp; REPAIR COMMANDS
                  </div>
                  {Object.entries(resource.installationRecipe.fixCommands).map(([err, fixCmd], i) => (
                    <div key={i} className="text-xs text-gray-300 font-mono flex items-center justify-between">
                      <span className="text-amber-300">{err}</span>
                      <code className="text-cyan-400 font-bold bg-black px-2 py-0.5 rounded">{fixCmd}</code>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SECURITY & PROVENANCE AUDIT */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              {/* Security Audit Badge */}
              <div className="p-5 rounded-2xl bg-gray-950/80 border border-emerald-500/30 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-gray-400">AI INFRASTRUCTURE SECURITY STATUS</div>
                  <div className="text-lg font-black text-white mt-1 flex items-center gap-2">
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/40">
                      {resource.securityCheck.auditStatus} AUDIT VERIFIED
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{resource.securityCheck.details}</p>
                </div>
                <ShieldCheck className="w-10 h-10 text-emerald-400" />
              </div>

              {/* Security Risk Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-800 flex justify-between items-center">
                  <span className="text-gray-400">Prompt Injection Risk:</span>
                  <span className="font-bold text-emerald-400">{resource.securityCheck.promptInjectionRisk}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-800 flex justify-between items-center">
                  <span className="text-gray-400">File System Access:</span>
                  <span className="font-bold text-cyan-400">{resource.securityCheck.fileSystemAccess}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-800 flex justify-between items-center">
                  <span className="text-gray-400">Tool Exploitation Risk:</span>
                  <span className="font-bold text-purple-300">{resource.securityCheck.toolAbuseRisk}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-800 flex justify-between items-center">
                  <span className="text-gray-400">Network Access:</span>
                  <span className="font-bold text-amber-400">{resource.securityCheck.networkAccess ? 'Outbound Web Allowed' : '100% Offline Airgapped'}</span>
                </div>
              </div>

              {/* Provenance Record */}
              <div className="p-4 rounded-xl bg-gray-950/60 border border-gray-800 space-y-2 text-xs font-mono">
                <div className="font-bold text-cyan-400 flex items-center gap-1.5">
                  <Lock className="w-4 h-4" /> PROVENANCE INSPECTOR VERIFICATION METADATA
                </div>
                <div className="text-gray-400">Discovered From: <span className="text-white">{resource.provenance.sourceDiscovered}</span></div>
                <div className="text-gray-400">Verified Timestamp: <span className="text-white">{resource.provenance.verifiedAt}</span></div>
                <div className="text-gray-400">Original Author: <span className="text-white">{resource.provenance.author}</span></div>
              </div>
            </div>
          )}

          {/* TAB 5: EXPORT TO ECOSYSTEM */}
          {activeTab === 'convert' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950 to-pink-950 border border-purple-500/30 space-y-2">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" /> CONVERT DISCOVERED RESOURCE INTO ECOSYSTEM ENTITY
                </h3>
                <p className="text-xs text-purple-200">
                  Import this repository directly into Agent Atlas Cortex modules as an Agent, Skill, Project, or MCP server configuration.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => onImportAsAgent && onImportAsAgent(resource)}
                  className="p-4 rounded-xl bg-gray-950 border border-purple-500/30 hover:border-purple-500/60 text-left space-y-2 transition-all group"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white group-hover:text-cyan-300">
                    <span className="flex items-center gap-2"><Bot className="w-4 h-4 text-purple-400" /> Import as Agent</span>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-300" />
                  </div>
                  <p className="text-xs text-gray-400">Creates an agent definition in Agent Builder with system prompt and recommended model.</p>
                </button>

                <button
                  onClick={() => onBuildProject && onBuildProject(resource)}
                  className="p-4 rounded-xl bg-gray-950 border border-cyan-500/30 hover:border-cyan-500/60 text-left space-y-2 transition-all group"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white group-hover:text-cyan-300">
                    <span className="flex items-center gap-2"><Code className="w-4 h-4 text-cyan-400" /> Build as Project</span>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-300" />
                  </div>
                  <p className="text-xs text-gray-400">Adds project to Project Lab with automated setup script and dependency configuration.</p>
                </button>

                <button
                  onClick={() => onRunTerminalCmd(`npx skills add ${resource.repositoryUrl}`)}
                  className="p-4 rounded-xl bg-gray-950 border border-emerald-500/30 hover:border-emerald-500/60 text-left space-y-2 transition-all group"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white group-hover:text-emerald-300">
                    <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-emerald-400" /> Register as Skill</span>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-300" />
                  </div>
                  <p className="text-xs text-gray-400">Installs package into Skills Library via `npx skills add` CLI format.</p>
                </button>

                <button
                  onClick={() => onRunTerminalCmd(`npx -y @modelcontextprotocol/server-${resource.slug}`)}
                  className="p-4 rounded-xl bg-gray-950 border border-pink-500/30 hover:border-pink-500/60 text-left space-y-2 transition-all group"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white group-hover:text-pink-300">
                    <span className="flex items-center gap-2"><Layers className="w-4 h-4 text-pink-400" /> Configure as MCP Server</span>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-pink-300" />
                  </div>
                  <p className="text-xs text-gray-400">Registers Model Context Protocol endpoint into MCP Center for agent tool calling.</p>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800 bg-[#070914] flex items-center justify-between">
          <div className="text-xs text-gray-400 font-mono">
            FIT: <strong className="text-cyan-400">{compat.fitScore}%</strong> ({compat.verdict})
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-xs font-bold text-gray-300 hover:text-white">
              Close
            </button>
            <button
              onClick={() => onOpenInstaller(resource)}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" /> Install Resource Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
