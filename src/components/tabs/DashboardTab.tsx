import React from 'react';
import {
  Rocket,
  Plus,
  FileCode,
  Layers,
  Cpu,
  Shield,
  Sparkles,
  Brain,
  Activity,
  ChevronRight,
  Folder,
  Play,
  CheckCircle2,
  Box,
  Bot
} from 'lucide-react';
import type { ActiveTab, AgentItem, ProjectItem, ModelItem, SystemLog, HardwareInfo } from '../../types';
import { BrainVisual } from '../common/BrainVisual';

interface DashboardTabProps {
  onSelectTab: (tab: ActiveTab) => void;
  agents: AgentItem[];
  projects: ProjectItem[];
  models: ModelItem[];
  logs: SystemLog[];
  hardware: HardwareInfo;
  onOpenSetupModal: (p: ProjectItem) => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  onSelectTab,
  agents: _agents,
  projects: _projects,
  models: _models,
  logs: _logs,
  hardware: _hardware,
  onOpenSetupModal: _onOpenSetupModal,
}) => {
  return (
    <div className="relative space-y-6 text-left pb-12 font-sans select-none overflow-hidden rounded-3xl p-2 min-h-screen">
      {/* Dynamic Animated Ambient Multi-Color Light Orbs */}
      <div className="absolute top-0 left-10 w-[32rem] h-[32rem] bg-gradient-to-tr from-purple-600/40 to-pink-600/40 rounded-full blur-[120px] luxury-orb-purple pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[36rem] h-[36rem] bg-gradient-to-br from-cyan-500/35 to-blue-600/35 rounded-full blur-[140px] luxury-orb-cyan pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/3 w-[30rem] h-[30rem] bg-gradient-to-r from-rose-500/35 to-amber-500/25 rounded-full blur-[130px] luxury-orb-magenta pointer-events-none z-0" />
      <div className="absolute top-20 right-1/4 w-80 h-80 bg-gradient-to-tr from-emerald-500/25 to-teal-400/25 rounded-full blur-[100px] luxury-orb-gold pointer-events-none z-0" />

      {/* Dashboard Top Row: Hero Banner & Top-Right System Overview (Reference Image 3 Layout) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Central Dashboard Hero Card with Luxury Multi-Color Glassmorphic Aesthetic */}
        <div className="lg:col-span-8 p-7 relative overflow-hidden flex flex-col justify-between rounded-3xl luxury-glass-card bg-gradient-to-br from-slate-950/90 via-purple-950/40 to-indigo-950/80 border border-purple-500/40 shadow-[0_15px_60px_rgba(168,85,247,0.25)]">
          {/* Top Decorative Neon Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 opacity-80" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-4 flex-1 text-left">
              <div className="text-xs font-bold text-purple-300 tracking-wide flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
                <span>Welcome back, AgentMaster!</span> 👋
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                Build. <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">Remember.</span> <span className="bg-gradient-to-r from-rose-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent">Secure.</span> <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">Run.</span>
              </h1>

              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed max-w-xl font-medium drop-shadow">
                Your all-in-one local AI agent platform to discover, build, test, secure and run intelligent agents on your machine.
              </p>

              {/* Status Chips Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 text-[11px] font-bold">
                <div className="px-3.5 py-1.5 rounded-full bg-cyan-950/90 border border-cyan-400/60 text-cyan-300 flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  100% Local Mode
                </div>
                <div className="px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-400/60 text-emerald-300 flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  All Systems Good
                </div>
                <div className="px-3.5 py-1.5 rounded-full bg-purple-950/90 border border-purple-400/60 text-purple-200 flex items-center gap-1.5 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                  <Cpu className="w-3.5 h-3.5 text-purple-300" />
                  RTX 3060 Active
                </div>
                <div className="px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-gray-200">
                  32 GB Memory
                </div>
                <div className="px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-gray-200">
                  2.1 TB Storage
                </div>
              </div>
            </div>

            {/* Holographic 3D AI Brain Core */}
            <div className="shrink-0 flex items-center justify-center relative">
              <BrainVisual size="compact" onNodeClick={(tab) => onSelectTab(tab as ActiveTab)} />
            </div>
          </div>
        </div>

        {/* Top Right System Overview Panel */}
        <div className="lg:col-span-4 p-6 rounded-3xl luxury-glass-card bg-gradient-to-br from-slate-950/90 via-indigo-950/50 to-slate-950/90 border border-purple-500/40 shadow-[0_15px_60px_rgba(6,182,212,0.2)] flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4]" /> System Overview
            </span>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/60 text-emerald-300 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> LIVE
            </span>
          </div>

          {/* 4 Circular Ring Gauges Grid */}
          <div className="grid grid-cols-4 gap-2 text-center">
            {/* CPU 24% */}
            <div className="space-y-1">
              <div className="relative w-14 h-14 mx-auto flex items-center justify-center filter drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                  <circle cx="28" cy="28" r="22" stroke="#3b82f6" strokeWidth="4" strokeDasharray="138" strokeDashoffset="104" fill="transparent" strokeLinecap="round" />
                </svg>
                <span className="absolute text-[11px] font-black text-white">24%</span>
              </div>
              <div className="text-[10px] font-bold text-gray-300">CPU</div>
            </div>

            {/* GPU 67% */}
            <div className="space-y-1">
              <div className="relative w-14 h-14 mx-auto flex items-center justify-center filter drop-shadow-[0_0_10px_rgba(16,185,129,0.6)]">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                  <circle cx="28" cy="28" r="22" stroke="#10b981" strokeWidth="4" strokeDasharray="138" strokeDashoffset="45" fill="transparent" strokeLinecap="round" />
                </svg>
                <span className="absolute text-[11px] font-black text-white">67%</span>
              </div>
              <div className="text-[10px] font-bold text-gray-300">GPU</div>
            </div>

            {/* RAM 58% */}
            <div className="space-y-1">
              <div className="relative w-14 h-14 mx-auto flex items-center justify-center filter drop-shadow-[0_0_10px_rgba(168,85,247,0.6)]">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                  <circle cx="28" cy="28" r="22" stroke="#a855f7" strokeWidth="4" strokeDasharray="138" strokeDashoffset="57" fill="transparent" strokeLinecap="round" />
                </svg>
                <span className="absolute text-[11px] font-black text-white">58%</span>
              </div>
              <div className="text-[10px] font-bold text-gray-300">RAM</div>
            </div>

            {/* VRAM 45% */}
            <div className="space-y-1">
              <div className="relative w-14 h-14 mx-auto flex items-center justify-center filter drop-shadow-[0_0_10px_rgba(245,158,11,0.6)]">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                  <circle cx="28" cy="28" r="22" stroke="#f59e0b" strokeWidth="4" strokeDasharray="138" strokeDashoffset="75" fill="transparent" strokeLinecap="round" />
                </svg>
                <span className="absolute text-[11px] font-black text-white">45%</span>
              </div>
              <div className="text-[10px] font-bold text-gray-300">VRAM</div>
            </div>
          </div>

          <div className="text-[10px] text-gray-300 font-mono flex justify-between border-t border-purple-500/30 pt-2">
            <span>Ryzen 5 5500H</span>
            <span className="text-cyan-400 font-bold">18.6 / 32 GB RAM</span>
            <span className="text-amber-400 font-bold">5.4 / 12 GB VRAM</span>
          </div>

          {/* Telemetry Line Waveform Chart */}
          <div className="h-10 w-full flex items-end gap-1 px-1 bg-slate-950/80 rounded-xl border border-purple-500/30 p-1 shadow-inner">
            {[35, 45, 60, 50, 75, 80, 65, 90, 70, 55, 60, 40, 85, 95, 70, 65, 80, 50, 60, 45, 75, 85, 90, 60].map((val, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-cyan-500 via-purple-500 to-pink-500 rounded-t shadow-[0_0_6px_rgba(236,72,153,0.5)]"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 text-[10px] text-gray-300 font-mono bg-slate-950/90 p-2.5 rounded-xl border border-purple-500/30">
            <div>
              <span className="block text-gray-400 text-[9px]">Storage</span>
              <strong className="text-white font-bold">1.2 TB / 2 TB</strong>
            </div>
            <div>
              <span className="block text-gray-400 text-[9px]">Network</span>
              <strong className="text-white font-bold">125 MB/s</strong>
            </div>
            <div>
              <span className="block text-gray-400 text-[9px]">Uptime</span>
              <strong className="text-white font-bold">2d 14h 32m</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Navigation Cards Strip */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {/* Discover & Learn */}
        <div
          onClick={() => onSelectTab('discover')}
          className="p-4 rounded-2xl luxury-glass-card luxury-glass-card-interactive bg-gradient-to-r from-purple-950/70 via-slate-950/90 to-purple-950/70 border border-purple-500/40 hover:border-purple-400 flex items-center gap-3 group transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600/40 to-pink-600/40 border border-purple-400/80 flex items-center justify-center text-purple-200 group-hover:scale-110 transition-transform shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.6)]">
            <Sparkles className="w-5.5 h-5.5 text-purple-300" />
          </div>
          <div className="text-left overflow-hidden">
            <div className="text-xs font-extrabold text-white group-hover:text-purple-300 truncate">Discover &amp; Learn</div>
            <div className="text-[10px] text-purple-200/80 truncate">Explore 93+ AI Projects</div>
          </div>
        </div>

        {/* Build & Customize */}
        <div
          onClick={() => onSelectTab('builder')}
          className="p-4 rounded-2xl luxury-glass-card luxury-glass-card-interactive bg-gradient-to-r from-blue-950/70 via-slate-950/90 to-cyan-950/70 border border-blue-500/40 hover:border-blue-400 flex items-center gap-3 group transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600/40 to-cyan-600/40 border border-blue-400/80 flex items-center justify-center text-blue-200 group-hover:scale-110 transition-transform shrink-0 shadow-[0_0_20px_rgba(59,130,246,0.6)]">
            <Layers className="w-5.5 h-5.5 text-cyan-300" />
          </div>
          <div className="text-left overflow-hidden">
            <div className="text-xs font-extrabold text-white group-hover:text-cyan-300 truncate">Build &amp; Customize</div>
            <div className="text-[10px] text-cyan-200/80 truncate">Templates, RAG, MCP</div>
          </div>
        </div>

        {/* Remember & Evolve */}
        <div
          onClick={() => onSelectTab('memory')}
          className="p-4 rounded-2xl luxury-glass-card luxury-glass-card-interactive bg-gradient-to-r from-teal-950/70 via-slate-950/90 to-emerald-950/70 border border-teal-500/40 hover:border-teal-400 flex items-center gap-3 group transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-600/40 to-emerald-600/40 border border-teal-400/80 flex items-center justify-center text-teal-200 group-hover:scale-110 transition-transform shrink-0 shadow-[0_0_20px_rgba(20,184,166,0.6)]">
            <Brain className="w-5.5 h-5.5 text-teal-300" />
          </div>
          <div className="text-left overflow-hidden">
            <div className="text-xs font-extrabold text-white group-hover:text-teal-300 truncate">Remember &amp; Evolve</div>
            <div className="text-[10px] text-teal-200/80 truncate">Long-Term Memory &amp; Skills</div>
          </div>
        </div>

        {/* Secure & Govern */}
        <div
          onClick={() => onSelectTab('security')}
          className="p-4 rounded-2xl luxury-glass-card luxury-glass-card-interactive bg-gradient-to-r from-rose-950/70 via-slate-950/90 to-pink-950/70 border border-rose-500/40 hover:border-rose-400 flex items-center gap-3 group transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-rose-600/40 to-pink-600/40 border border-rose-400/80 flex items-center justify-center text-rose-200 group-hover:scale-110 transition-transform shrink-0 shadow-[0_0_20px_rgba(244,63,94,0.6)]">
            <Shield className="w-5.5 h-5.5 text-rose-300" />
          </div>
          <div className="text-left overflow-hidden">
            <div className="text-xs font-extrabold text-white group-hover:text-rose-300 truncate">Secure &amp; Govern</div>
            <div className="text-[10px] text-rose-200/80 truncate">Policies, Scans, Red Team</div>
          </div>
        </div>

        {/* Run & Deploy */}
        <div
          onClick={() => onSelectTab('projects')}
          className="p-4 rounded-2xl luxury-glass-card luxury-glass-card-interactive bg-gradient-to-r from-pink-950/70 via-slate-950/90 to-purple-950/70 border border-pink-500/40 hover:border-pink-400 flex items-center gap-3 group transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-600/40 to-purple-600/40 border border-pink-400/80 flex items-center justify-center text-pink-200 group-hover:scale-110 transition-transform shrink-0 shadow-[0_0_20px_rgba(236,72,153,0.6)]">
            <Rocket className="w-5.5 h-5.5 text-pink-300" />
          </div>
          <div className="text-left overflow-hidden">
            <div className="text-xs font-extrabold text-white group-hover:text-pink-300 truncate">Run &amp; Deploy</div>
            <div className="text-[10px] text-pink-200/80 truncate">Run Locally or Sandbox</div>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Row: Quick Launch & My Projects & Active Agents */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Quick Launch Panel with Glowing Rocket Visual */}
            <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 shadow-[0_15px_50px_rgba(168,85,247,0.2)] flex flex-col justify-between space-y-4">
              <div className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_10px_#ec4899]" /> Quick Launch
              </div>
              
              {/* Glowing 3D Rocket Artwork Container */}
              <div className="relative h-28 rounded-2xl bg-gradient-to-br from-purple-950/80 via-slate-950 to-indigo-950/80 border border-purple-500/50 flex items-center justify-center overflow-hidden shadow-inner">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.4),transparent_75%)] animate-pulse" />
                <div className="relative z-10 flex flex-col items-center justify-center">
                  <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-cyan-400 p-[2px] shadow-[0_0_40px_rgba(236,72,153,0.9)] animate-bounce">
                    <div className="w-full h-full bg-[#090b1c] rounded-full flex items-center justify-center text-cyan-300">
                      <Rocket className="w-6 h-6 fill-cyan-400 text-cyan-300" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons Stack */}
              <div className="space-y-2">
                <button
                  onClick={() => onSelectTab('builder')}
                  className="w-full p-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(236,72,153,0.6)] hover:scale-105 transition-all"
                >
                  <Plus className="w-4 h-4" /> Create New Agent
                </button>
                <button
                  onClick={() => onSelectTab('projects')}
                  className="w-full p-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-gray-200 text-xs font-bold flex items-center justify-center gap-2 hover:border-cyan-400 hover:text-white transition-all"
                >
                  <FileCode className="w-3.5 h-3.5 text-cyan-400" /> Import Project
                </button>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="w-full p-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-gray-200 text-xs font-bold flex items-center justify-center gap-2 hover:border-indigo-400 hover:text-white transition-all"
                >
                  <Layers className="w-3.5 h-3.5 text-indigo-400" /> Launch Sandbox (Floci)
                </button>
                <button
                  onClick={() => onSelectTab('models')}
                  className="w-full p-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-gray-200 text-xs font-bold flex items-center justify-center gap-2 hover:border-emerald-400 hover:text-white transition-all"
                >
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" /> Run Model Locally
                </button>
                <button
                  onClick={() => onSelectTab('builder')}
                  className="w-full p-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-gray-200 text-xs font-bold flex items-center justify-center gap-2 hover:border-purple-400 hover:text-white transition-all"
                >
                  <Bot className="w-3.5 h-3.5 text-purple-400" /> Open Agent Builder
                </button>
              </div>
            </div>

            {/* My Projects */}
            <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 shadow-[0_15px_50px_rgba(59,130,246,0.2)] flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4]" /> My Projects
                </span>
                <button onClick={() => onSelectTab('projects')} className="text-[10px] font-bold text-cyan-400 hover:underline">
                  View All
                </button>
              </div>

              <div className="space-y-2.5">
                {[
                  { title: 'HealthGPT Assistant', tag: 'RAG • Llama3', time: '2h ago', color: '#a855f7' },
                  { title: 'CodeXpert Agent', tag: 'AutoGen • Python', time: '5h ago', color: '#3b82f6' },
                  { title: 'PDF Researcher', tag: 'RAG • LangChain', time: '1d ago', color: '#f43f5e' },
                  { title: 'Vision Analyzer', tag: 'Qwen2.5-VL', time: '2d ago', color: '#06b6d4' },
                  { title: 'Data Insight Bot', tag: 'CrewAI', time: '3d ago', color: '#10b981' },
                ].map((p, idx) => (
                  <div
                    key={idx}
                    onClick={() => onSelectTab('projects')}
                    className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800/80 hover:border-purple-500/60 cursor-pointer flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <div 
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-extrabold text-xs shadow-md shrink-0"
                        style={{ backgroundColor: `${p.color}30`, border: `1px solid ${p.color}` }}
                      >
                        <Folder className="w-4 h-4" style={{ color: p.color }} />
                      </div>
                      <div className="text-left overflow-hidden">
                        <div className="text-xs font-extrabold text-white group-hover:text-cyan-300 truncate max-w-[100px]">
                          {p.title}
                        </div>
                        <div className="text-[9px] text-gray-400 font-medium truncate">{p.tag}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {p.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Agents */}
            <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 shadow-[0_15px_50px_rgba(16,185,129,0.2)] flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981]" /> Active Agents
                </span>
                <button onClick={() => onSelectTab('builder')} className="text-[10px] font-bold text-cyan-400 hover:underline">
                  View All
                </button>
              </div>

              <div className="space-y-2.5">
                {[
                  { name: 'Research Agent', status: 'Running', color: '#a855f7' },
                  { name: 'Web Crawler', status: 'Idle', color: '#6b7280' },
                  { name: 'Data Analyst', status: 'Running', color: '#3b82f6' },
                  { name: 'Doc Summarizer', status: 'Idle', color: '#6b7280' },
                  { name: 'Code Assistant', status: 'Running', color: '#10b981' },
                ].map((ag, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800/80 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-xl border flex items-center justify-center text-white font-extrabold text-xs shadow-md shrink-0"
                        style={{ backgroundColor: `${ag.color}25`, borderColor: ag.color }}
                      >
                        <Bot className="w-4 h-4" style={{ color: ag.color }} />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-extrabold text-white">{ag.name}</div>
                        <div className="text-[9px] font-mono text-gray-400">{ag.status}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[9px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                          ag.status === 'Running'
                            ? 'bg-emerald-950/90 text-emerald-400 border border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                            : 'bg-slate-900 text-gray-400 border border-slate-800'
                        }`}
                      >
                        {ag.status === 'Running' && <Play className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />}
                        {ag.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row: System Activity Live Feed & Resource Monitor & Top Models */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* System Activity Live Feed */}
            <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" /> System Activity
                </span>
                <span className="text-[9px] text-emerald-400 font-mono font-bold">Live Feed</span>
              </div>

              <div className="space-y-2 font-mono text-[10px] text-gray-200 max-h-44 overflow-y-auto pr-1">
                {[
                  { time: '10:24:32', msg: 'Agent "Research Agent" started successfully' },
                  { time: '10:24:18', msg: 'RAG Ingestion completed: 245 documents' },
                  { time: '10:24:05', msg: 'Model "Qwen2.5-VL" loaded (7.6 GB)' },
                  { time: '10:23:51', msg: 'MCP Server "Filesystem" connected' },
                  { time: '10:23:40', msg: 'Security scan completed: No threats found' },
                ].map((l, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/90 border border-slate-800/80">
                    <span className="text-cyan-400 font-bold shrink-0">{l.time}</span>
                    <span className="text-gray-200 truncate">{l.msg}</span>
                  </div>
                ))}
              </div>

              {/* Waveform visual representation */}
              <div className="h-6 w-full flex items-end gap-1 opacity-90 pt-1">
                {[40, 60, 25, 85, 90, 50, 70, 30, 95, 60, 45, 80, 55, 75, 40, 90, 65, 30, 85, 50].map((val, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-purple-600 via-pink-500 to-cyan-400 rounded-t"
                    style={{ height: `${val}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Resource Monitor Line Graphs */}
            <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white uppercase tracking-wider">Resource Monitor</span>
                <span className="text-[9px] text-cyan-400 font-mono font-bold">Live</span>
              </div>

              <div className="space-y-3 text-[10px] font-mono">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-300 font-bold">CPU</span>
                    <span className="text-blue-400 font-extrabold">24%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full w-[24%]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-300 font-bold">GPU</span>
                    <span className="text-emerald-400 font-extrabold">67%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full w-[67%]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-300 font-bold">RAM</span>
                    <span className="text-purple-400 font-extrabold">58%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-gradient-to-r from-purple-600 to-pink-500 rounded-full w-[58%]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-300 font-bold">VRAM</span>
                    <span className="text-amber-400 font-extrabold">45%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-gradient-to-r from-amber-600 to-yellow-400 rounded-full w-[45%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Top Models */}
            <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white uppercase tracking-wider">Top Models</span>
                <button onClick={() => onSelectTab('models')} className="text-[10px] font-bold text-cyan-400 hover:underline">
                  Manage
                </button>
              </div>

              <div className="space-y-2">
                {[
                  { name: 'Qwen2.5-VL', size: '7.6 GB', color: '#a855f7' },
                  { name: 'Llama 3.1 8B', size: '4.9 GB', color: '#3b82f6' },
                  { name: 'Mistral Nemo', size: '3.8 GB', color: '#f59e0b' },
                  { name: 'Phi-3 Mini', size: '2.3 GB', color: '#ec4899' },
                  { name: 'Gemma 2B', size: '1.6 GB', color: '#10b981' },
                ].map((m, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-950/90 border border-slate-800/80 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-6 h-6 rounded-lg flex items-center justify-center text-xs shadow-sm"
                        style={{ backgroundColor: `${m.color}25`, border: `1px solid ${m.color}` }}
                      >
                        <Box className="w-3.5 h-3.5" style={{ color: m.color }} />
                      </div>
                      <span className="font-bold text-white truncate max-w-[100px]">{m.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 font-extrabold">{m.size}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Cards (4 cols): Memory Hub, Security Score, Storage Overview */}
        <div className="lg:col-span-4 space-y-6">
          {/* Memory Hub Card */}
          <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 shadow-[0_15px_50px_rgba(168,85,247,0.2)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]" /> Memory Hub
              </span>
              <span className="text-[10px] text-purple-300 font-mono font-bold">ChromaDB</span>
            </div>

            <div className="flex items-center gap-5">
              {/* Circular Gauge 68% */}
              <div className="relative w-20 h-20 shrink-0 flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(168,85,247,0.7)]">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" stroke="#1e293b" strokeWidth="6" fill="transparent" />
                  <circle cx="40" cy="40" r="32" stroke="#a855f7" strokeWidth="6" strokeDasharray="201" strokeDashoffset="64" fill="transparent" strokeLinecap="round" />
                </svg>
                <span className="absolute text-sm font-black text-white">68%</span>
              </div>

              <div className="space-y-1 text-xs">
                <div className="text-gray-200 font-semibold">
                  Skills: <strong className="text-white">128</strong>
                </div>
                <div className="text-[10px] text-gray-300">Memories: <strong className="text-purple-300">3,542</strong></div>
                <div className="text-[10px] text-gray-300">Documents: <strong className="text-cyan-300">1,248</strong></div>
                <div className="text-[10px] text-gray-300">CodeGraph: <strong className="text-amber-300">842</strong></div>
              </div>
            </div>

            <button
              onClick={() => onSelectTab('memory')}
              className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-purple-900/90 to-indigo-900/90 border border-purple-400/60 text-purple-100 text-xs font-extrabold hover:scale-102 transition-all flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              Open Memory Hub <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Security Score Card */}
          <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 shadow-[0_15px_50px_rgba(16,185,129,0.2)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981]" /> Security Score
              </span>
              <span className="text-[10px] font-extrabold text-emerald-400 tracking-wider">EXCELLENT</span>
            </div>

            <div className="flex items-center gap-5">
              {/* Golden Shield Badge */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-950 to-slate-950 border-2 border-emerald-400 flex flex-col items-center justify-center text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.6)] shrink-0">
                <span className="text-2xl font-black">92</span>
                <span className="text-[9px] text-emerald-300/80 font-bold">/100</span>
              </div>

              <div className="space-y-1 text-xs">
                <div className="text-gray-200 flex items-center gap-1.5 font-bold">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" /> Ring Policies Active
                </div>
                <div className="text-[10px] text-gray-300">126 Threats Blocked</div>
                <div className="text-[10px] text-gray-300">MCP Scan: <strong className="text-emerald-400">Clean</strong></div>
                <div className="text-[10px] text-gray-300">Red Team: <strong className="text-emerald-400">Passed</strong></div>
              </div>
            </div>

            <button
              onClick={() => onSelectTab('security')}
              className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-emerald-900/90 to-teal-900/90 border border-emerald-400/60 text-emerald-200 text-xs font-extrabold hover:scale-102 transition-all flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            >
              Open Security Center <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Storage Overview Donut Chart Card */}
          <div className="p-5 rounded-3xl luxury-glass-card bg-slate-950/90 border border-purple-500/40 shadow-[0_15px_50px_rgba(6,182,212,0.2)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4]" /> Storage Overview
              </span>
              <span className="text-[10px] text-cyan-300 font-mono font-bold">NVMe SSD</span>
            </div>

            <div className="flex items-center gap-5">
              {/* Circular Storage Pie Chart Representation */}
              <div className="relative w-20 h-20 shrink-0 flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(6,182,212,0.7)]">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" stroke="#1e293b" strokeWidth="8" fill="transparent" />
                  <circle cx="40" cy="40" r="32" stroke="#06b6d4" strokeWidth="8" strokeDasharray="201" strokeDashoffset="80" fill="transparent" />
                </svg>
                <div className="absolute text-center">
                  <span className="text-xs font-black text-white block">1.2 TB</span>
                  <span className="text-[8px] text-gray-300 font-bold block">of 2 TB</span>
                </div>
              </div>

              <div className="space-y-1 text-[10px] text-gray-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_6px_#a855f7]" /> Models: <strong className="text-white">512 GB</strong>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#06b6d4]" /> Projects: <strong className="text-white">256 GB</strong>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" /> Datasets: <strong className="text-white">128 GB</strong>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_6px_#ec4899]" /> Others: <strong className="text-white">256 GB</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
