import React, { useState, useEffect } from 'react';
import {
  Server,
  Cpu,
  HardDrive,
  Activity,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Zap,
  Shield,
  Layers,
  Monitor,
  Terminal,
  X
} from 'lucide-react';
import { detectHostServerProfile, type HostServerProfile } from '../../services/serverEnvironmentDetector';

interface ServerEnvironmentInspectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ServerEnvironmentInspector: React.FC<ServerEnvironmentInspectorProps> = ({ isOpen, onClose }) => {
  const [profile, setProfile] = useState<HostServerProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfile = async () => {
    setIsLoading(true);
    const data = await detectHostServerProfile();
    setProfile(data);
    setIsLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      refreshProfile();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/70 backdrop-blur-sm font-sans animate-fade-in">
      <div className="w-full max-w-2xl h-full bg-[#070914] border-l border-purple-500/30 p-6 flex flex-col justify-between overflow-y-auto space-y-6 text-left font-mono text-xs">
        {/* Header Bar */}
        <div className="space-y-2 border-b border-gray-800 pb-4">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-bold">
              DYNAMIC HOST ENVIRONMENT INSPECTOR
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={refreshProfile}
                disabled={isLoading}
                className="p-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-white"
                title="Re-Scan Server Hardware"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
              <button onClick={onClose} className="p-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-cyan-400" /> Host System &amp; Server Specs
          </h2>
          <p className="text-[11px] text-gray-400">
            Real-time telemetry profiling your current laptop or server environment to ensure optimal AI model execution.
          </p>
        </div>

        {/* Profile Content */}
        {isLoading || !profile ? (
          <div className="p-12 text-center text-gray-400 font-mono space-y-2">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto text-purple-400" />
            <div>Profiling host CPU cores, memory, GPU, VRAM, and Ollama endpoint...</div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Top Environment Badge */}
            <div className="glass-card p-4 border-purple-500/30 bg-gradient-to-r from-[#0d0922] via-[#0b122c] to-[#04111d] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-[10px] text-purple-300 uppercase font-bold">ACTIVE DEPLOYMENT TARGET</div>
                <div className="text-sm font-black text-white flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-cyan-400" /> {profile.osName}
                </div>
                <div className="text-[10px] text-gray-400">Host: {profile.hostname} | Arch: {profile.architecture}</div>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-200 font-bold text-center">
                <div className="text-[9px] text-purple-400">MAX RECOMMENDED CAPACITY</div>
                <div className="text-xs text-white font-black">{profile.maxRecommendedModelSize}</div>
              </div>
            </div>

            {/* Hardware Metrics 4-Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="glass-card p-3 border-purple-500/20 space-y-1">
                <span className="text-[9px] text-gray-400 uppercase">CPU CORES</span>
                <div className="text-sm font-black text-white flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" /> {profile.cpuCores} Threads
                </div>
                <div className="text-[9px] text-gray-500 truncate">{profile.cpuModelName}</div>
              </div>

              <div className="glass-card p-3 border-purple-500/20 space-y-1">
                <span className="text-[9px] text-gray-400 uppercase">SYSTEM RAM</span>
                <div className="text-sm font-black text-cyan-300 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" /> {profile.totalRamGB} GB
                </div>
                <div className="text-[9px] text-gray-500">{profile.freeRamGB} GB Available</div>
              </div>

              <div className="glass-card p-3 border-purple-500/20 space-y-1">
                <span className="text-[9px] text-gray-400 uppercase">GPU / ACCELERATION</span>
                <div className="text-sm font-black text-purple-300 flex items-center gap-1.5 truncate">
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> {profile.gpuAccelerationBackend}
                </div>
                <div className="text-[9px] text-purple-400 truncate">{profile.gpuRenderer}</div>
              </div>

              <div className="glass-card p-3 border-purple-500/20 space-y-1">
                <span className="text-[9px] text-gray-400 uppercase">LOCAL STORAGE</span>
                <div className="text-sm font-black text-emerald-300 flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-emerald-400" /> {profile.storageQuotaGB} GB
                </div>
                <div className="text-[9px] text-gray-500">{profile.storageUsageGB} GB Free</div>
              </div>
            </div>

            {/* Live Ollama Server Status */}
            <div className="glass-card p-4 border-purple-500/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-emerald-400" /> Ollama Local Engine Status
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                  profile.isOllamaConnected
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                    : 'bg-amber-950 text-amber-300 border-amber-500/40'
                }`}>
                  {profile.isOllamaConnected ? `ONLINE (${profile.ollamaVersion})` : 'LOCAL FALLBACK ACTIVE'}
                </span>
              </div>

              <div className="text-[11px] text-gray-300">
                Endpoint: <strong className="text-white">{profile.ollamaEndpoint}</strong> | Installed Models:{' '}
                <strong className="text-purple-300">{profile.installedModels.join(', ')}</strong>
              </div>
            </div>

            {/* Model Suitability Analysis for Current Server Spec */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-white uppercase flex items-center justify-between">
                <span>Model Compatibility Matrix for this Machine</span>
                <span className="text-[10px] text-cyan-400">Quantization Fit Analysis</span>
              </h3>

              <div className="space-y-2">
                {profile.modelSuitabilityList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-gray-950 border border-gray-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-xs">{item.modelCategory}</span>
                        <span className="px-1.5 py-0.2 rounded bg-black text-cyan-300 text-[9px] border border-gray-800 font-bold">
                          {item.recommendedQuant}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-400 max-w-md">{item.reasoning}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <div className="text-[9px] text-gray-500">SPEED ESTIMATE</div>
                        <div className="text-xs font-bold text-cyan-300">{item.estimatedTokSec} tok/s</div>
                      </div>

                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-bold border ${
                        item.suitability === 'EXCELLENT'
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                          : item.suitability === 'GOOD'
                          ? 'bg-blue-950 text-blue-300 border-blue-500/40'
                          : item.suitability === 'MARGINAL'
                          ? 'bg-amber-950 text-amber-300 border-amber-500/40'
                          : 'bg-rose-950 text-rose-300 border-rose-500/40'
                      }`}>
                        {item.suitability}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer Close Action */}
        <div className="pt-4 border-t border-gray-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
