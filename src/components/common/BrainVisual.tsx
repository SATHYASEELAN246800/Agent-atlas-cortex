import React from 'react';

interface BrainVisualProps {
  size?: 'normal' | 'compact' | 'landing';
  onNodeClick?: (tab: string) => void;
}

export const BrainVisual: React.FC<BrainVisualProps> = ({ size = 'normal', onNodeClick }) => {
  const isLanding = size === 'landing';
  const isCompact = size === 'compact';

  const containerSize = isLanding ? 'w-[520px] h-[520px]' : isCompact ? 'w-[260px] h-[260px]' : 'w-[420px] h-[420px]';

  return (
    <div className={`relative flex items-center justify-center ${containerSize} select-none`}>
      {/* Outer Glowing Holographic Orbit Rings */}
      <div className="absolute inset-0 rounded-full border border-purple-500/20 animate-orbit pointer-events-none" />
      <div
        className="absolute inset-4 rounded-full border border-cyan-500/25 pointer-events-none"
        style={{ animation: 'orbitSpin 14s linear infinite reverse' }}
      />
      <div className="absolute inset-12 rounded-full border border-dashed border-pink-500/30 pointer-events-none animate-orbit" />

      {/* Central Pedestal / Hologram Platform Visual */}
      <div className="absolute bottom-2 w-3/4 h-12 bg-gradient-to-t from-cyan-500/20 via-purple-500/10 to-transparent rounded-full blur-md" />
      <div className="absolute bottom-6 w-1/2 h-4 border-b-2 border-cyan-400/80 rounded-full shadow-[0_0_25px_#06b6d4]" />

      {/* Glowing Neon Brain SVG Graphic */}
      <div className="relative z-10 animate-brain flex items-center justify-center">
        <svg
          viewBox="0 0 200 200"
          className={isLanding ? 'w-64 h-64' : isCompact ? 'w-32 h-32' : 'w-52 h-52'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Holographic Shield Globe */}
          <circle cx="100" cy="90" r="75" stroke="url(#brainGrad)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />

          {/* Left Hemisphere Synapses */}
          <path
            d="M95 50 C70 45, 45 60, 45 85 C45 105, 60 120, 75 130 C85 135, 95 135, 95 135"
            stroke="url(#brainGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#glow)"
          />
          <path d="M85 60 C65 65, 55 80, 60 95 C65 110, 80 120, 92 125" stroke="#ec4899" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M75 75 C60 85, 70 100, 85 110" stroke="#a855f7" strokeWidth="2.5" />

          {/* Right Hemisphere Synapses */}
          <path
            d="M105 50 C130 45, 155 60, 155 85 C155 105, 140 120, 125 130 C115 135, 105 135, 105 135"
            stroke="url(#brainGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#glow)"
          />
          <path d="M115 60 C135 65, 145 80, 140 95 C135 110, 120 120, 108 125" stroke="#06b6d4" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M125 75 C140 85, 130 100, 115 110" stroke="#3b82f6" strokeWidth="2.5" />

          {/* Central Hexagon Core Symbol with "A" or "AI" */}
          <polygon
            points="100,65 120,77 120,103 100,115 80,103 80,77"
            fill="#090d1a"
            stroke="url(#brainGrad)"
            strokeWidth="3"
            filter="url(#glow)"
          />
          <text
            x="100"
            y="97"
            fill="#ffffff"
            fontSize="22"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            textAnchor="middle"
          >
            A
          </text>

          {/* Pulsing Synapse Nodes */}
          <circle cx="75" cy="65" r="4" fill="#ec4899" className="animate-ping" />
          <circle cx="125" cy="65" r="4" fill="#06b6d4" className="animate-ping" />
          <circle cx="55" cy="95" r="3.5" fill="#a855f7" />
          <circle cx="145" cy="95" r="3.5" fill="#3b82f6" />
          <circle cx="80" cy="125" r="3" fill="#06b6d4" />
          <circle cx="120" cy="125" r="3" fill="#ec4899" />
        </svg>
      </div>

      {/* Floating Capability Nodes (Reference Image 1 & 2 exact labels & positions) */}
      {!isCompact && (
        <>
          {/* Top Left: BUILD */}
          <div
            onClick={() => onNodeClick && onNodeClick('builder')}
            className="absolute -top-2 left-0 cursor-pointer group hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/80 border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xs">
                &lt;/&gt;
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-white tracking-wider">BUILD</div>
                <div className="text-[9px] text-purple-200/70">Agent Builder • Low-Code</div>
              </div>
            </div>
          </div>

          {/* Mid Left: MEMORY */}
          <div
            onClick={() => onNodeClick && onNodeClick('memory')}
            className="absolute top-1/3 -left-6 cursor-pointer group hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-950/80 border border-teal-500/50 shadow-[0_0_15px_rgba(20,184,166,0.3)]">
              <div className="w-7 h-7 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400 text-xs">
                🧠
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-white tracking-wider">MEMORY</div>
                <div className="text-[9px] text-teal-200/70">Long-Term & Knowledge</div>
              </div>
            </div>
          </div>

          {/* Bottom Left: PROJECTS */}
          <div
            onClick={() => onNodeClick && onNodeClick('projects')}
            className="absolute bottom-12 -left-2 cursor-pointer group hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-950/80 border border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 text-xs">
                📁
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-white tracking-wider">PROJECTS</div>
                <div className="text-[9px] text-amber-200/70">93+ AI Templates & Demos</div>
              </div>
            </div>
          </div>

          {/* Top Right: SECURE */}
          <div
            onClick={() => onNodeClick && onNodeClick('security')}
            className="absolute -top-2 right-0 cursor-pointer group hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-950/80 border border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
              <div className="w-7 h-7 rounded-lg bg-rose-500/20 flex items-center justify-center text-rose-400 text-xs">
                🛡️
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-white tracking-wider">SECURE</div>
                <div className="text-[9px] text-rose-200/70">Red Teaming • MCP Scan</div>
              </div>
            </div>
          </div>

          {/* Mid Right: MODELS */}
          <div
            onClick={() => onNodeClick && onNodeClick('models')}
            className="absolute top-1/3 -right-6 cursor-pointer group hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-950/80 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-xs">
                📦
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-white tracking-wider">MODELS</div>
                <div className="text-[9px] text-cyan-200/70">Local Qwen2.5-VL Vision</div>
              </div>
            </div>
          </div>

          {/* Bottom Right: SANDBOX */}
          <div
            onClick={() => onNodeClick && onNodeClick('sandbox')}
            className="absolute bottom-12 -right-2 cursor-pointer group hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-950/80 border border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs">
                ☁️
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-white tracking-wider">SANDBOX</div>
                <div className="text-[9px] text-indigo-200/70">Local Cloud Floci</div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
