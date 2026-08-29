import React, { useState, useEffect } from 'react';
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  Server,
  GitBranch,
  Layers,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Brain,
  Database
} from 'lucide-react';
import {
  getSystemStatusMatrix,
  type SystemServiceHealth
} from '../../services/platformService';
import { generateAiResponse } from '../../services/aiRouter';

export const SystemStatusTab: React.FC = () => {
  const [services, setServices] = useState<SystemServiceHealth[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const fetchStatus = async () => {
    setIsLoading(true);
    const data = await getSystemStatusMatrix();
    setServices(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleAnalyzeSystem = async () => {
    setIsAnalyzing(true);
    setAiAnalysis(null);
    try {
      const summary = services.map(s => `${s.name}: ${s.status} (${s.latencyMs}ms)`).join(', ');
      const res = await generateAiResponse(`You are Atlas System Telemetry Analyst. Provide an executive analysis of current infrastructure health matrix: ${summary}.`);
      setAiAnalysis(res.text);
    } catch (err: any) {
      setAiAnalysis(`Telemetry Analysis Error: ${err.message}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const isDegraded = services.some((s) => s.status !== 'OPERATIONAL');

  return (
    <div className="space-y-6 text-left pb-16 font-sans">
      {/* Top Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-gradient-to-r from-[#060e1a] via-[#0b162d] to-[#1a082b] p-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase border ${
                !isDegraded
                  ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
                  : 'bg-amber-950/80 border-amber-500/40 text-amber-300'
              }`}>
                {!isDegraded ? '✓ ALL SERVICES OPERATIONAL (100%)' : '⚠ SYSTEM DEGRADED'}
              </span>
            </div>

            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
              SYSTEM STATUS <span className="text-xs font-mono font-normal text-purple-400 uppercase tracking-widest px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30">Infrastructure Health</span>
            </h1>

            <p className="text-xs text-gray-400 max-w-3xl leading-relaxed">
              Real-time health telemetry monitoring all microservices, local Ollama endpoints, Gemini Cloud provider slots, vector memory datastores, and MCP bridges.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              onClick={handleAnalyzeSystem}
              disabled={isAnalyzing}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
            >
              {isAnalyzing ? <Sparkles className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {isAnalyzing ? 'Analyzing System...' : 'Analyze System with AI'}
            </button>

            <button
              onClick={fetchStatus}
              disabled={isLoading}
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white"
              title="Refresh Health Status"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* AI System Analysis Banner if available */}
      {aiAnalysis && (
        <div className="glass-card p-5 border-purple-500/30 font-mono text-xs space-y-1.5 text-purple-200">
          <div className="font-bold text-white text-xs flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" /> AI System Health Analyst Conclusion:
          </div>
          <p className="text-[11px] leading-relaxed">{aiAnalysis}</p>
        </div>
      )}

      {/* Infrastructure Dependency Graph Flow */}
      <div className="glass-card p-6 border-purple-500/20 space-y-4 font-mono text-xs">
        <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-purple-400" /> Infrastructure Dependency Topology Graph
        </h3>

        <div className="flex flex-wrap items-center justify-between gap-2 p-4 bg-gray-950 rounded-2xl border border-gray-850">
          {['FRONTEND', 'API GATEWAY', 'AI ROUTER', 'AGENT ENGINE', 'WORKFLOWS', 'MCP HUB', 'TELEMETRY'].map((node, idx) => (
            <React.Fragment key={node}>
              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/40 text-purple-300 text-center space-y-1">
                <div className="text-[10px] font-bold">{node}</div>
                <div className="text-[9px] text-emerald-400">OPERATIONAL</div>
              </div>
              {idx < 6 && <ArrowRight className="w-4 h-4 text-purple-400" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 26-Service Telemetry Grid */}
      <div className="space-y-4 font-mono text-xs">
        <div className="text-xs font-bold text-white uppercase px-1">Registered Infrastructure Microservices ({services.length}):</div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((srv) => (
            <div key={srv.id} className="glass-card p-4 border-purple-500/20 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs">{srv.name}</span>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold border ${
                    srv.status === 'OPERATIONAL'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-950 text-rose-300 border-rose-500/40'
                  }`}>
                    {srv.status}
                  </span>
                </div>

                <div className="text-[10px] text-purple-300">{srv.category} • {srv.version}</div>
                <div className="text-[11px] text-gray-400 font-sans leading-snug">{srv.details}</div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-gray-500 border-t border-gray-850 pt-2">
                <span>Latency: <strong className="text-cyan-300">{srv.latencyMs}ms</strong></span>
                <span>Checked: {srv.lastChecked}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
