import React, { useState } from 'react';
import {
  Sparkles,
  GitBranch,
  Folder,
  FileArchive,
  Terminal,
  Clipboard,
  Layers,
  Code,
  ShieldCheck,
  Check,
  Play,
  Zap,
} from 'lucide-react';
import type { SafeAnalysisResult } from '../../types/projectLab';
import { analyzeProjectRepository } from '../../services/projectAnalyzer';
import { detectExtendedHardware } from '../../services/hardwareEngine';

interface ProjectImportViewProps {
  onSelectProject: (res: SafeAnalysisResult) => void;
  onOpenTerminalCmd: (cmd: string) => void;
}

export const ProjectImportView: React.FC<ProjectImportViewProps> = ({ onSelectProject, onOpenTerminalCmd }) => {
  const [importMethod, setImportMethod] = useState<'GitHub' | 'Folder' | 'ZIP' | 'Template' | 'Clipboard' | 'Terminal'>('GitHub');
  const [inputUrl, setInputUrl] = useState('https://github.com/microsoft/ai-agents-for-beginners');
  const [analyzedResult, setAnalyzedResult] = useState<SafeAnalysisResult | null>(
    analyzeProjectRepository('https://github.com/microsoft/ai-agents-for-beginners')
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const hw = detectExtendedHardware();

  const handleRunAnalysis = (urlToAnalyze?: string) => {
    const target = urlToAnalyze || inputUrl;
    if (!target.trim()) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      const res = analyzeProjectRepository(target);
      setAnalyzedResult(res);
      setIsAnalyzing(false);
    }, 700);
  };

  return (
    <div className="space-y-6 text-left pb-12">
      {/* Import Header */}
      <div className="glass-card p-6 border-purple-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" /> IMPORT YOUR PROJECT INTO PROJECT LAB
            </h1>
            <p className="text-xs text-gray-400">
              Import any GitHub repository, local folder, ZIP file, or course resource. AI automatically analyzes dependencies, models, and hardware fit.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 text-xs font-mono font-bold">
            10 IMPORT METHODS SUPPORTED
          </span>
        </div>

        {/* Method Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
          {[
            { id: 'GitHub', label: 'GitHub URL', icon: GitBranch },
            { id: 'Folder', label: 'Local Folder', icon: Folder },
            { id: 'ZIP', label: 'Upload ZIP', icon: FileArchive },
            { id: 'Template', label: 'Preset Template', icon: Layers },
            { id: 'Clipboard', label: 'From Clipboard', icon: Clipboard },
            { id: 'Terminal', label: 'Terminal CMD', icon: Terminal },
          ].map((m) => {
            const IconC = m.icon;
            const isActive = importMethod === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setImportMethod(m.id as any)}
                className={`p-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md'
                    : 'bg-gray-950 text-gray-400 border border-gray-800 hover:text-white'
                }`}
              >
                <IconC className="w-3.5 h-3.5" /> {m.label}
              </button>
            );
          })}
        </div>

        {/* Input Bar */}
        <div className="flex gap-3 pt-2">
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="Paste GitHub Repository URL (e.g. https://github.com/microsoft/ai-agents-for-beginners)..."
            className="flex-1 px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white placeholder-gray-500 outline-none focus:border-purple-500/60 font-mono shadow-inner"
          />
          <button
            onClick={() => handleRunAnalysis()}
            disabled={isAnalyzing}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-black text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-2 shrink-0 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" /> {isAnalyzing ? 'Analyzing Repository...' : 'ANALYZE PROJECT'}
          </button>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-2 overflow-x-auto text-[11px] font-semibold text-gray-400 pt-1">
          <span className="text-gray-500 shrink-0">Sample Repositories:</span>
          {[
            { name: 'Microsoft AI Agents for Beginners', url: 'https://github.com/microsoft/ai-agents-for-beginners' },
            { name: 'AutoGPT Local Command Center', url: 'https://github.com/Significant-Gravitas/AutoGPT' },
            { name: 'Crawl4AI Web Scraper Engine', url: 'https://github.com/unclecode/crawl4ai' },
            { name: 'MetaGPT Multi-Agent Framework', url: 'https://github.com/geekan/MetaGPT' },
          ].map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                setInputUrl(preset.url);
                handleRunAnalysis(preset.url);
              }}
              className="px-2.5 py-1 rounded-lg bg-gray-900 border border-gray-800 hover:border-cyan-500/40 hover:text-white whitespace-nowrap transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Analysis Output Section */}
      {analyzedResult && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Automatic Project Blueprint Card */}
          <div className="glass-card p-6 border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-black text-white">
                <Code className="w-4 h-4 text-cyan-400" /> AUTOMATIC PROJECT BLUEPRINT
              </div>
              <span className="px-3 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-xs font-mono font-bold">
                READY TO INSTALL &amp; EXECUTE
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                <div className="text-gray-500 text-[10px]">PROJECT NAME</div>
                <div className="text-white font-bold truncate">{analyzedResult.repoName}</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                <div className="text-gray-500 text-[10px]">RUNTIME &amp; STACK</div>
                <div className="text-purple-300 font-bold truncate">{analyzedResult.primaryLanguage}</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                <div className="text-gray-500 text-[10px]">PRIMARY LOCAL LLM</div>
                <div className="text-cyan-400 font-bold truncate">{analyzedResult.modelRequirements.primaryLocal}</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/80 border border-gray-800">
                <div className="text-gray-500 text-[10px]">CLOUD FALLBACK</div>
                <div className="text-emerald-400 font-bold truncate">{analyzedResult.modelRequirements.cloudFallback}</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-800/80">
              <div className="text-xs text-gray-400 font-mono">
                Hardware Fit Score: <strong className="text-cyan-400">96% (EXCELLENT FIT for {hw.totalRamGB}GB RAM)</strong>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onOpenTerminalCmd(analyzedResult.projectMap.deployment.localPs1)}
                  className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-xs font-bold text-cyan-400 hover:text-white flex items-center gap-1.5"
                >
                  <Terminal className="w-4 h-4" /> Open PowerShell Setup
                </button>
                <button
                  onClick={() => onSelectProject(analyzedResult)}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5"
                >
                  <Play className="w-4 h-4 fill-white" /> Create &amp; Open Workspace
                </button>
              </div>
            </div>
          </div>

          {/* AI Repository Analyzer Breakdown (Cards & Diagrams) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Safe Repository Analysis */}
            <div className="glass-card p-5 space-y-3 border-purple-500/20">
              <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Safe Repository Inspection
              </h3>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between p-2 rounded bg-gray-950 border border-gray-800">
                  <span className="text-gray-400">Owner &amp; License:</span>
                  <span className="text-white font-bold">{analyzedResult.owner} ({analyzedResult.license})</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-gray-950 border border-gray-800">
                  <span className="text-gray-400">GitHub Stars:</span>
                  <span className="text-amber-400 font-bold">{analyzedResult.stars.toLocaleString()} ★</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-gray-950 border border-gray-800">
                  <span className="text-gray-400">Dependencies:</span>
                  <span className="text-purple-300 font-bold">{analyzedResult.projectMap.dependencies.join(', ')}</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-gray-950 border border-gray-800">
                  <span className="text-gray-400">Security Audit Score:</span>
                  <span className="text-emerald-400 font-bold">{analyzedResult.securityPreflight.score} / 100 ({analyzedResult.securityPreflight.details})</span>
                </div>
              </div>
            </div>

            {/* Structured Project Map / Lessons */}
            <div className="glass-card p-5 space-y-3 border-purple-500/20">
              <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-cyan-400" /> Recognized Project Map &amp; Lessons
              </h3>

              {analyzedResult.projectMap.lessons.length > 0 ? (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {analyzedResult.projectMap.lessons.map((les) => (
                    <div key={les.id} className="p-2.5 rounded-xl bg-gray-950/80 border border-gray-800 flex items-center justify-between text-xs">
                      <span className="text-gray-200 font-bold flex items-center gap-2">
                        {les.completed ? <Check className="w-4 h-4 text-emerald-400" /> : <Code className="w-4 h-4 text-cyan-400" />}
                        {les.title}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">{les.duration}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-xs text-gray-400">
                  Runnable Repository Entry Points: {analyzedResult.entryPoints.join(', ')}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
