import React from 'react';
import {
  Power,
  ShieldCheck,
  Star,
  Cpu,
  Eye,
  ExternalLink,
  Layers,
  Terminal,
} from 'lucide-react';
import type { SkillItemFull } from '../../types/skillsLibrary';

interface SkillsMarketplaceGridProps {
  skills: SkillItemFull[];
  onSelectSkill: (skill: SkillItemFull) => void;
  onToggleEnableSkill: (id: string) => void;
  onToggleInstallSkill?: (id: string) => void;
  onOpenTestLab: (skill: SkillItemFull) => void;
}

export const SkillsMarketplaceGrid: React.FC<SkillsMarketplaceGridProps> = ({
  skills,
  onSelectSkill,
  onToggleEnableSkill,
  onToggleInstallSkill,
  onOpenTestLab,
}) => {
  if (skills.length === 0) {
    return (
      <div className="glass-card p-12 text-center space-y-3 border-gray-800">
        <Layers className="w-12 h-12 text-purple-400 mx-auto opacity-50" />
        <h3 className="text-sm font-bold text-white font-mono">NO SKILLS MATCH YOUR QUERY</h3>
        <p className="text-xs text-gray-400">Try adjusting your category filter or search keywords.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
      {skills.map((skill) => (
        <div
          key={skill.id}
          className={`glass-card p-5 border transition-all flex flex-col justify-between group relative overflow-hidden ${
            skill.isEnabled
              ? 'bg-[#070918] border-purple-500/30 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]'
              : 'bg-[#050712] border-gray-800/80 opacity-80 hover:opacity-100'
          }`}
        >
          {/* Subtle Top Glow Indicator */}
          <div
            className={`absolute top-0 left-0 right-0 h-1 ${
              skill.isEnabled
                ? 'bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500'
                : 'bg-gray-800'
            }`}
          />

          <div className="space-y-3 pt-1">
            {/* Header badges */}
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 font-bold uppercase">
                {skill.category}
              </span>

              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> {skill.securityScore}/100
                </span>
                <span className="text-gray-500 font-bold">{skill.version}</span>
              </div>
            </div>

            {/* Title & Description */}
            <div>
              <h3
                onClick={() => onSelectSkill(skill)}
                className="text-sm font-extrabold text-white group-hover:text-cyan-300 cursor-pointer transition-colors flex items-center justify-between"
              >
                <span>{skill.name}</span>
                {skill.isVerified && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                    Verified
                  </span>
                )}
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-1 line-clamp-2 leading-relaxed">
                {skill.description}
              </p>
            </div>

            {/* Model & Hardware Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1 text-[9px] font-mono">
              {skill.models.map((m, idx) => (
                <span
                  key={idx}
                  className={`px-2 py-0.5 rounded border flex items-center gap-1 ${
                    m === 'Qwen2.5-VL'
                      ? 'bg-purple-950 text-purple-300 border-purple-500/40'
                      : m === 'Ollama'
                      ? 'bg-cyan-950 text-cyan-300 border-cyan-500/40'
                      : 'bg-blue-950 text-blue-300 border-blue-500/40'
                  }`}
                >
                  {m === 'Qwen2.5-VL' ? <Eye className="w-2.5 h-2.5" /> : <Cpu className="w-2.5 h-2.5" />} {m}
                </span>
              ))}

              <span className="px-2 py-0.5 rounded bg-gray-900 text-gray-400 border border-gray-800">
                RAM: {skill.hardware.ram}
              </span>
            </div>

            {/* Social / GitHub Resource Links if available */}
            {(skill.linkedinRefUrl || skill.youtubeRefUrl || skill.repoUrl) && (
              <div className="flex items-center gap-2 pt-1 text-[10px] font-mono text-cyan-400">
                <ExternalLink className="w-3 h-3 text-gray-400" />
                {skill.linkedinRefUrl && (
                  <a
                    href={skill.linkedinRefUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline text-purple-300"
                  >
                    LinkedIn Resource
                  </a>
                )}
                {skill.youtubeRefUrl && (
                  <a
                    href={skill.youtubeRefUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline text-rose-300"
                  >
                    YouTube Demo
                  </a>
                )}
                {skill.repoUrl && !skill.linkedinRefUrl && (
                  <a href={skill.repoUrl} target="_blank" rel="noreferrer" className="hover:underline text-cyan-300">
                    GitHub Repo
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Card Footer Actions */}
          <div className="pt-3 mt-4 border-t border-gray-800/80 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-[10px] text-gray-400">
              <span className="flex items-center gap-0.5 text-amber-400 font-bold">
                <Star className="w-3 h-3 fill-amber-400" /> {skill.rating}
              </span>
              <span>•</span>
              <span>{(skill.runsCount / 1000).toFixed(1)}k runs</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onOpenTestLab(skill)}
                className="px-2.5 py-1 rounded-lg bg-gray-900 hover:bg-gray-800 text-cyan-300 border border-gray-800 font-bold text-[10px] flex items-center gap-1"
                title="Test skill live"
              >
                <Terminal className="w-3 h-3 text-cyan-400" /> Test
              </button>

              {onToggleInstallSkill && (
                <button
                  onClick={() => onToggleInstallSkill(skill.id)}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[10px] border transition-all ${
                    skill.isInstalled
                      ? 'bg-purple-950/60 text-purple-300 border-purple-500/30 hover:bg-purple-900'
                      : 'bg-cyan-950 text-cyan-300 border-cyan-500/40 hover:bg-cyan-900'
                  }`}
                >
                  {skill.isInstalled ? 'Installed' : '+ Install'}
                </button>
              )}

              <button
                onClick={() => onToggleEnableSkill(skill.id)}
                className={`px-3 py-1 rounded-lg font-bold text-[10px] flex items-center gap-1.5 transition-all ${
                  skill.isEnabled
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-900'
                    : 'bg-gray-900 text-gray-400 border border-gray-800 hover:text-white'
                }`}
              >
                <Power className="w-3 h-3" />
                {skill.isEnabled ? 'Active' : 'Disabled'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
