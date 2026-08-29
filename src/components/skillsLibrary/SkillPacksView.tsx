import React from 'react';
import { Layers, Download, ExternalLink } from 'lucide-react';
import type { SkillPack } from '../../types/skillsLibrary';

interface SkillPacksViewProps {
  packs: SkillPack[];
  onInstallPack: (packId: string) => void;
}

export const SkillPacksView: React.FC<SkillPacksViewProps> = ({ packs, onInstallPack }) => {
  return (
    <div className="space-y-4 text-left">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3">
        <div>
          <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 font-mono">
            <Layers className="w-4 h-4 text-pink-400" /> CURATED SKILL PACKS &amp; AGENT BUNDLES
          </h2>
          <p className="text-xs text-gray-400">
            One-click installation bundles for open-source AI projects, Microsoft suites, and local memory engines.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 font-mono">
        {packs.map((pack) => (
          <div
            key={pack.id}
            className="glass-card p-5 border-purple-500/30 bg-[#070918] hover:border-cyan-400 transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-bold">
                  {pack.badge}
                </span>
                <span className="text-[10px] text-cyan-400 font-bold">{pack.skillCount} SKILLS</span>
              </div>

              <h3 className="text-sm font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                {pack.name}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">{pack.description}</p>
            </div>

            <div className="pt-3 border-t border-gray-800 space-y-3">
              {pack.sourceUrl && (
                <a
                  href={pack.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] text-purple-300 hover:underline flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3 text-cyan-400" /> Verified Resource Link
                </a>
              )}

              <button
                onClick={() => onInstallPack(pack.id)}
                className="w-full py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg"
              >
                <Download className="w-3.5 h-3.5" /> INSTALL FULL {pack.name.toUpperCase()}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
