import React, { useState } from 'react';
import { 
  Rocket, 
  Play, 
  Star, 
  Download, 
  Shield, 
  Cpu, 
  Database, 
  Zap, 
  Layers, 
  Lock, 
  Sparkles, 
  Terminal, 
  CheckCircle2
} from 'lucide-react';

interface LandingPageProps {
  onLaunchAgentDock: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunchAgentDock }) => {
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden text-gray-100 flex flex-col justify-between p-4 md:p-6 font-sans select-none bg-[#030611]">
      {/* Background Artwork Layer - Positioned to preserve top orbital ring of AI Brain without clipping */}
      <div 
        className="absolute inset-0 bg-cover pointer-events-none z-0"
        style={{
          backgroundImage: "url('/ChatGPT Image Aug 26, 2026, 06_46_13 PM.png')",
          backgroundPosition: 'center 18%'
        }}
      />

      {/* Gentle Top Fade - Smoothly blends header top border without blurring artwork */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#030611]/90 to-transparent pointer-events-none z-10" />

      {/* Gentle Bottom Fade - Smoothly blends footer bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#030611]/95 to-transparent pointer-events-none z-10" />

      {/* Top Header Bar */}
      <header className="relative z-30 flex items-center justify-between px-6 py-3 rounded-2xl bg-slate-950/60 border border-purple-500/35 backdrop-blur-md shadow-lg shrink-0 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 p-[2px] shadow-[0_0_20px_rgba(168,85,247,0.6)]">
            <div className="w-full h-full bg-[#080c1a] rounded-[9px] flex items-center justify-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-extrabold text-base">
                A
              </span>
            </div>
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-wider text-white flex items-center gap-1.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              AGENT ATLAS <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent font-black">CORTEX</span>
            </div>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-gray-100 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
          <a href="#features" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
            Features <span className="text-[10px]">▾</span>
          </a>
          <a href="#capabilities" className="hover:text-cyan-400 transition-colors">
            Capabilities
          </a>
          <a href="#resources" className="hover:text-cyan-400 transition-colors">
            Resources
          </a>
          <a href="#security" className="hover:text-cyan-400 transition-colors">
            Security
          </a>
          <a href="#pricing" className="hover:text-cyan-400 transition-colors">
            Pricing
          </a>
          <a href="#docs" className="hover:text-cyan-400 transition-colors">
            Docs
          </a>
          <a href="#community" className="hover:text-cyan-400 transition-colors">
            Community
          </a>
        </nav>

        {/* Right Nav CTAs */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/agent-atlas/agent-atlas-cortex"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-950/70 border border-gray-700/60 text-xs font-semibold text-gray-200 hover:border-purple-500/50 transition-all"
          >
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            Star on GitHub
          </a>

          <button
            onClick={onLaunchAgentDock}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 text-white font-bold text-xs shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:opacity-90 hover:scale-105 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download Now
          </button>
        </div>
      </header>

      {/* Main Hero Section - Pure Unblurred Center */}
      <main className="relative z-20 w-full max-w-7xl mx-auto px-4 py-2 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Hero Column - Clean Text Block without Big Dark Background Box */}
        <div className="lg:col-span-5 space-y-4 text-left z-10 max-w-md">
          {/* Top Pill Chip */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/90 border border-purple-500/60 text-purple-300 text-[11px] font-semibold tracking-wider uppercase shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            YOUR LOCAL AI COMMAND CENTER
          </div>

          {/* Main Title & Subtitle */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)]">
              AGENT ATLAS <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]">CORTEX</span>
            </h1>

            {/* Stylish Dot-Free Multi-Color Glowing Action Strip */}
            <div className="flex flex-wrap items-center gap-2 py-1">
              <span className="px-3 py-1 rounded-xl bg-purple-950/90 border border-purple-500/60 text-purple-300 text-xs font-black tracking-wider shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:scale-105 transition-all">
                BUILD
              </span>
              <span className="text-pink-400 font-extrabold text-xs">✦</span>
              <span className="px-3 py-1 rounded-xl bg-pink-950/90 border border-pink-500/60 text-pink-300 text-xs font-black tracking-wider shadow-[0_0_15px_rgba(236,72,153,0.4)] hover:scale-105 transition-all">
                EQUIP
              </span>
              <span className="text-cyan-400 font-extrabold text-xs">✦</span>
              <span className="px-3 py-1 rounded-xl bg-cyan-950/90 border border-cyan-500/60 text-cyan-300 text-xs font-black tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:scale-105 transition-all">
                REMEMBER
              </span>
              <span className="text-rose-400 font-extrabold text-xs">✦</span>
              <span className="px-3 py-1 rounded-xl bg-rose-950/90 border border-rose-500/60 text-rose-300 text-xs font-black tracking-wider shadow-[0_0_15px_rgba(244,63,94,0.4)] hover:scale-105 transition-all">
                SECURE
              </span>
              <span className="text-emerald-400 font-extrabold text-xs">✦</span>
              <span className="px-3 py-1 rounded-xl bg-emerald-950/90 border border-emerald-500/60 text-emerald-300 text-xs font-black tracking-wider shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:scale-105 transition-all">
                RUN
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-200 font-medium leading-relaxed drop-shadow">
            The all-in-one platform to discover, build, and run intelligent AI agents with long-term memory, powerful skills,
            security, and local privacy.
          </p>

          {/* Primary & Secondary Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onLaunchAgentDock}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 text-white font-extrabold text-xs shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:scale-105 hover:shadow-[0_0_40px_rgba(6,182,212,0.8)] transition-all cursor-pointer"
            >
              <Rocket className="w-4 h-4 fill-white" />
              Launch AgentDock
            </button>

            <button
              onClick={() => setShowVideoModal(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gray-950/80 border border-gray-700/80 text-white font-bold text-xs hover:border-cyan-400/60 hover:bg-gray-900/80 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
              Watch Overview
            </button>
          </div>
        </div>

        {/* Right Hero Column: Unobstructed Background Artwork with Interactive Glowing Nodes */}
        <div className="lg:col-span-7 relative h-[420px] hidden md:flex items-center justify-center z-20">
          <div className="relative w-full h-full max-w-2xl mx-auto">
            
            {/* Center Interactive Brain Hotspot */}
            <div 
              onClick={onLaunchAgentDock}
              className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full group cursor-pointer flex flex-col items-center justify-center z-30"
              title="Click to Launch AgentDock Command Center"
            >
              <div className="w-full h-full rounded-full border-2 border-transparent group-hover:border-cyan-400 group-hover:shadow-[0_0_60px_rgba(6,182,212,0.8)] transition-all duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/90 border border-cyan-400 text-cyan-300 text-[10px] px-3 py-1 rounded-full font-bold shadow-xl whitespace-nowrap">
                  🚀 Launch AgentDock
                </span>
              </div>
            </div>

            {/* Transparent Interactive Hotspots over the 6 artwork nodes */}
            <div 
              onClick={onLaunchAgentDock}
              className="absolute top-[5%] left-[28%] w-40 h-16 rounded-xl border border-transparent hover:border-purple-400/60 hover:bg-purple-500/10 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all duration-300 cursor-pointer z-20"
              title="Open Agent Builder"
            />
            <div 
              onClick={onLaunchAgentDock}
              className="absolute top-[38%] left-[24%] w-40 h-16 rounded-xl border border-transparent hover:border-teal-400/60 hover:bg-teal-500/10 hover:shadow-[0_0_25px_rgba(20,184,166,0.4)] transition-all duration-300 cursor-pointer z-20"
              title="Open Long-Term Memory"
            />
            <div 
              onClick={onLaunchAgentDock}
              className="absolute bottom-[5%] left-[28%] w-40 h-16 rounded-xl border border-transparent hover:border-amber-400/60 hover:bg-amber-500/10 hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all duration-300 cursor-pointer z-20"
              title="Open 93+ AI Templates"
            />
            <div 
              onClick={onLaunchAgentDock}
              className="absolute top-[5%] right-[28%] w-40 h-16 rounded-xl border border-transparent hover:border-rose-400/60 hover:bg-rose-500/10 hover:shadow-[0_0_25px_rgba(244,63,94,0.4)] transition-all duration-300 cursor-pointer z-20"
              title="Open Red Teaming Security"
            />
            <div 
              onClick={onLaunchAgentDock}
              className="absolute top-[38%] right-[24%] w-40 h-16 rounded-xl border border-transparent hover:border-blue-400/60 hover:bg-blue-500/10 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all duration-300 cursor-pointer z-20"
              title="Open Local Vision Models"
            />
            <div 
              onClick={onLaunchAgentDock}
              className="absolute bottom-[5%] right-[28%] w-40 h-16 rounded-xl border border-transparent hover:border-violet-400/60 hover:bg-violet-500/10 hover:shadow-[0_0_25px_rgba(139,92,246,0.4)] transition-all duration-300 cursor-pointer z-20"
              title="Open Floci Local Cloud Sandbox"
            />

          </div>
        </div>
      </main>

      {/* Middle Capability Strip */}
      <section className="relative z-20 w-full max-w-7xl mx-auto px-2 shrink-0 my-1">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-3.5 rounded-2xl bg-slate-950/50 border border-purple-500/30 backdrop-blur-md shadow-lg">
          <div className="flex items-center gap-3 p-1">
            <div className="w-9 h-9 rounded-xl bg-purple-500/25 border border-purple-500/50 flex items-center justify-center text-purple-400 shrink-0 shadow-[0_0_12px_rgba(168,85,247,0.4)]">
              <Rocket className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg font-extrabold text-white leading-none drop-shadow">93+</div>
              <div className="text-[10px] text-gray-200 font-medium mt-1 drop-shadow">AI Projects Ready to Run</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-1">
            <div className="w-9 h-9 rounded-xl bg-teal-500/25 border border-teal-500/50 flex items-center justify-center text-teal-400 shrink-0 shadow-[0_0_12px_rgba(20,184,166,0.4)]">
              <Layers className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg font-extrabold text-white leading-none drop-shadow">20+</div>
              <div className="text-[10px] text-gray-200 font-medium mt-1 drop-shadow">Powerful Agent Skills</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-1">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/25 border border-cyan-500/50 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
              <Database className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg font-extrabold text-white leading-none drop-shadow">Local</div>
              <div className="text-[10px] text-gray-200 font-medium mt-1 drop-shadow">100% Private (On Machine)</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-1">
            <div className="w-9 h-9 rounded-xl bg-rose-500/25 border border-rose-500/50 flex items-center justify-center text-rose-400 shrink-0 shadow-[0_0_12px_rgba(244,63,94,0.4)]">
              <Shield className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg font-extrabold text-white leading-none drop-shadow">Enterprise</div>
              <div className="text-[10px] text-gray-200 font-medium mt-1 drop-shadow">Security & Governance</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-1">
            <div className="w-9 h-9 rounded-xl bg-amber-500/25 border border-amber-500/50 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_12px_rgba(245,158,11,0.4)]">
              <Zap className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg font-extrabold text-white leading-none drop-shadow">Blazing Fast</div>
              <div className="text-[10px] text-gray-200 font-medium mt-1 drop-shadow">Optimized for Hardware</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Trusted Tech Stack Bar */}
      <footer className="relative z-20 px-6 py-2 rounded-xl bg-slate-950/60 border border-gray-800/70 backdrop-blur-md shrink-0 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="text-[10px] font-bold text-gray-300 uppercase tracking-wider drop-shadow">
            TRUSTED BY DEVELOPERS, RESEARCHERS &amp; BUILDERS
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] text-gray-200">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span className="font-bold text-gray-100">Qwen2.5-VL</span>
              <span className="text-gray-400 text-[9px]">Vision Models</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-bold text-gray-100">Ollama</span>
              <span className="text-gray-400 text-[9px]">Local Inference</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-teal-400" />
              <span className="font-bold text-gray-100">RAG</span>
              <span className="text-gray-400 text-[9px]">Advanced Retrieval</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-pink-400" />
              <span className="font-bold text-gray-100">MCP</span>
              <span className="text-gray-400 text-[9px]">Model Context Protocol</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold text-gray-100">Floci</span>
              <span className="text-gray-400 text-[9px]">Local AWS Cloud</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-bold text-gray-100">Offline First</span>
              <span className="text-gray-400 text-[9px]">No Cloud Required</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Video Modal Overview */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-500/40 rounded-2xl max-w-2xl w-full p-6 space-y-4 text-left shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Play className="w-5 h-5 text-cyan-400" /> AGENT ATLAS CORTEX Product Tour
              </h3>
              <button onClick={() => setShowVideoModal(false)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>
            <div className="aspect-video bg-black/60 rounded-xl border border-gray-800 flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-purple-600/30 border border-purple-400 flex items-center justify-center text-purple-300 animate-pulse">
                <Play className="w-8 h-8 fill-purple-300 ml-1" />
              </div>
              <p className="text-sm text-gray-300">
                AgentAtlas Cortex operates 100% locally on your machine with Qwen2.5-VL vision capabilities, hardware-aware execution plans, Model Context Protocol integration, and red-teaming security scans.
              </p>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  setShowVideoModal(false);
                  onLaunchAgentDock();
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold text-xs"
              >
                Launch AgentDock Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
