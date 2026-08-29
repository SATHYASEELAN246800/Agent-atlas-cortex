import React from 'react';
import { X, Check, Cpu, Layers } from 'lucide-react';
import type { DiscoverResource } from '../../types/discover';
import { detectExtendedHardware, evaluateResourceHardwareFit } from '../../services/hardwareEngine';

interface ResourceComparisonModalProps {
  resources: DiscoverResource[];
  isOpen: boolean;
  onClose: () => void;
  onSelectResource: (r: DiscoverResource) => void;
}

export const ResourceComparisonModal: React.FC<ResourceComparisonModalProps> = ({
  resources,
  isOpen,
  onClose,
  onSelectResource,
}) => {
  if (!isOpen || resources.length === 0) return null;

  const hw = detectExtendedHardware();

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-card max-w-5xl w-full border-purple-500/30 overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-left">
        {/* Header */}
        <div className="p-5 border-b border-gray-800 bg-[#090c1a] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-white font-extrabold shadow-md">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-white">AI Resource Comparison Matrix</h2>
              <p className="text-xs text-gray-400">Comparing {resources.length} selected open-source AI projects against your hardware.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-gray-900 text-gray-400 hover:text-white border border-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Matrix Table */}
        <div className="p-6 overflow-x-auto overflow-y-auto flex-1">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 bg-gray-950/80">
                <th className="p-3 font-bold text-gray-400 uppercase text-[10px] w-44">Feature / Metric</th>
                {resources.map((r) => (
                  <th key={r.id} className="p-3 font-bold text-white min-w-[200px]">
                    <div className="text-sm font-extrabold text-cyan-300 truncate">{r.name}</div>
                    <div className="text-[10px] text-gray-400 font-mono">{r.category} • {r.stars.toLocaleString()} ★</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 font-sans">
              {/* Fit Verdict Row */}
              <tr>
                <td className="p-3 font-bold text-gray-300 bg-gray-950/40">Hardware Verdict</td>
                {resources.map((r) => {
                  const compat = evaluateResourceHardwareFit(r, hw);
                  return (
                    <td key={r.id} className="p-3 font-bold">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px]" style={{ backgroundColor: compat.badgeColor + '20', color: compat.badgeColor, border: `1px solid ${compat.badgeColor}40` }}>
                        {compat.verdict} ({compat.fitScore}%)
                      </span>
                    </td>
                  );
                })}
              </tr>

              {/* RAM Requirements */}
              <tr>
                <td className="p-3 font-bold text-gray-300 bg-gray-950/40">RAM Requirement</td>
                {resources.map((r) => (
                  <td key={r.id} className="p-3 text-gray-300 font-mono">
                    {r.hardwareRequirements.recommendedRamGB}GB ({r.hardwareRequirements.minRamGB}GB min)
                  </td>
                ))}
              </tr>

              {/* VRAM / GPU */}
              <tr>
                <td className="p-3 font-bold text-gray-300 bg-gray-950/40">GPU Acceleration</td>
                {resources.map((r) => (
                  <td key={r.id} className="p-3 text-gray-300">
                    {r.hardwareRequirements.requiresGpu ? (
                      <span className="text-amber-400 font-semibold flex items-center gap-1"><Cpu className="w-3.5 h-3.5" /> Recommended</span>
                    ) : (
                      <span className="text-emerald-400 font-semibold flex items-center gap-1"><Check className="w-3.5 h-3.5" /> CPU Supported</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* License */}
              <tr>
                <td className="p-3 font-bold text-gray-300 bg-gray-950/40">License</td>
                {resources.map((r) => (
                  <td key={r.id} className="p-3 text-cyan-300 font-mono font-bold">
                    {r.license}
                  </td>
                ))}
              </tr>

              {/* Framework & Runtime */}
              <tr>
                <td className="p-3 font-bold text-gray-300 bg-gray-950/40">Framework / Runtime</td>
                {resources.map((r) => (
                  <td key={r.id} className="p-3 text-purple-300 font-mono text-[11px]">
                    {r.framework} ({r.runtime})
                  </td>
                ))}
              </tr>

              {/* Security Audit */}
              <tr>
                <td className="p-3 font-bold text-gray-300 bg-gray-950/40">Security Status</td>
                {resources.map((r) => (
                  <td key={r.id} className="p-3 font-bold">
                    <span className={`px-2 py-0.5 rounded text-[10px] ${r.securityCheck.auditStatus === 'SAFE' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40' : 'bg-amber-950 text-amber-400 border border-amber-500/40'}`}>
                      {r.securityCheck.auditStatus}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Docker Required */}
              <tr>
                <td className="p-3 font-bold text-gray-300 bg-gray-950/40">Docker Dependency</td>
                {resources.map((r) => (
                  <td key={r.id} className="p-3 text-gray-300">
                    {r.securityCheck.dockerRequired ? 'Yes (Containerized)' : 'No (Native Execution)'}
                  </td>
                ))}
              </tr>

              {/* Action Buttons */}
              <tr className="bg-gray-950/60">
                <td className="p-3 font-bold text-gray-300">Action</td>
                {resources.map((r) => (
                  <td key={r.id} className="p-3">
                    <button
                      onClick={() => {
                        onSelectResource(r);
                        onClose();
                      }}
                      className="w-full py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs shadow hover:scale-105 transition-transform"
                    >
                      View &amp; Install
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
