import React, { useState } from 'react';
import { Cpu, HardDrive, Zap, Activity, RefreshCw, CheckCircle2, AlertTriangle, XCircle, Layers } from 'lucide-react';
import type { HardwareInfo } from '../../types';

interface HardwareTabProps {
  hardware: HardwareInfo;
}

interface ModelQuantProfile {
  id: string;
  name: string;
  family: string;
  parameterSize: string; // e.g. "7B"
  recommendedQuant: string;
  ramReqGB: Record<string, number>;
  vramReqGB: Record<string, number>;
  baseTokensPerSec: number;
}

export const HardwareTab: React.FC<HardwareTabProps> = ({ hardware }) => {
  const modelsCatalog: ModelQuantProfile[] = [
    {
      id: 'qwen2.5-7b',
      name: 'Qwen 2.5 7B Instruct',
      family: 'Qwen',
      parameterSize: '7B',
      recommendedQuant: 'Q4_K_M',
      ramReqGB: { Q2_K: 3.2, Q4_K_M: 4.8, Q6_K: 6.2, Q8_0: 7.9, FP16: 15.2 },
      vramReqGB: { Q2_K: 2.8, Q4_K_M: 4.5, Q6_K: 5.8, Q8_0: 7.5, FP16: 14.5 },
      baseTokensPerSec: 42,
    },
    {
      id: 'llama3.3-8b',
      name: 'Llama 3.3 8B Instruct',
      family: 'Meta Llama',
      parameterSize: '8B',
      recommendedQuant: 'Q4_K_M',
      ramReqGB: { Q2_K: 3.8, Q4_K_M: 5.4, Q6_K: 7.1, Q8_0: 9.0, FP16: 17.0 },
      vramReqGB: { Q2_K: 3.5, Q4_K_M: 5.0, Q6_K: 6.8, Q8_0: 8.5, FP16: 16.0 },
      baseTokensPerSec: 38,
    },
    {
      id: 'deepseek-r1-14b',
      name: 'DeepSeek R1 Distill 14B',
      family: 'DeepSeek',
      parameterSize: '14B',
      recommendedQuant: 'Q4_K_M',
      ramReqGB: { Q2_K: 6.0, Q4_K_M: 9.2, Q6_K: 12.4, Q8_0: 15.8, FP16: 29.5 },
      vramReqGB: { Q2_K: 5.5, Q4_K_M: 8.8, Q6_K: 11.8, Q8_0: 15.0, FP16: 28.0 },
      baseTokensPerSec: 28,
    },
    {
      id: 'gemma2-9b',
      name: 'Gemma 2 9B Instruct',
      family: 'Google Gemma',
      parameterSize: '9B',
      recommendedQuant: 'Q4_K_M',
      ramReqGB: { Q2_K: 4.2, Q4_K_M: 6.1, Q6_K: 8.0, Q8_0: 10.2, FP16: 19.2 },
      vramReqGB: { Q2_K: 3.9, Q4_K_M: 5.8, Q6_K: 7.6, Q8_0: 9.6, FP16: 18.0 },
      baseTokensPerSec: 35,
    },
    {
      id: 'phi4-14b',
      name: 'Phi 4 14B Reasoning',
      family: 'Microsoft Phi',
      parameterSize: '14B',
      recommendedQuant: 'Q4_K_M',
      ramReqGB: { Q2_K: 6.2, Q4_K_M: 9.5, Q6_K: 12.8, Q8_0: 16.2, FP16: 30.0 },
      vramReqGB: { Q2_K: 5.8, Q4_K_M: 9.0, Q6_K: 12.0, Q8_0: 15.4, FP16: 28.5 },
      baseTokensPerSec: 26,
    },
  ];

  const [selectedModelId, setSelectedModelId] = useState<string>('qwen2.5-7b');
  const [selectedQuant, setSelectedQuant] = useState<'Q2_K' | 'Q4_K_M' | 'Q6_K' | 'Q8_0' | 'FP16'>('Q4_K_M');

  const selectedModel = modelsCatalog.find((m) => m.id === selectedModelId) || modelsCatalog[0];
  const ramNeeded = selectedModel.ramReqGB[selectedQuant] || 5.0;
  const vramNeeded = selectedModel.vramReqGB[selectedQuant] || 4.5;

  const ramFitRatio = Math.min(100, Math.round((ramNeeded / (hardware.availableRamGB || 16)) * 100));
  const vramFitRatio = Math.min(100, Math.round((vramNeeded / (hardware.vramGB || 6)) * 100));

  let verdict = 'SMOOTH FIT';
  let verdictColor = 'text-emerald-400 border-emerald-500 bg-emerald-950/60';
  let IconV = CheckCircle2;

  if (vramNeeded <= (hardware.vramGB || 6)) {
    verdict = 'EXCELLENT GPU FIT';
    verdictColor = 'text-emerald-400 border-emerald-500 bg-emerald-950/60';
    IconV = CheckCircle2;
  } else if (ramNeeded <= (hardware.availableRamGB || 16)) {
    verdict = 'CPU FALLBACK FIT';
    verdictColor = 'text-amber-300 border-amber-500 bg-amber-950/60';
    IconV = AlertTriangle;
  } else {
    verdict = 'OUT OF MEMORY';
    verdictColor = 'text-rose-400 border-rose-500 bg-rose-950/60';
    IconV = XCircle;
  }

  return (
    <div className="space-y-6 text-left pb-16 min-h-screen font-sans">
      {/* 1. Header Banner */}
      <div className="glass-card p-6 border-purple-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-gradient-to-r from-[#070918] via-[#0f0c29] to-[#120a22]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-mono font-bold">
              CANIRUN.AI HARDWARE &amp; MODEL FIT AUDITOR
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> SYSTEM DETECTED
            </span>
          </div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2 tracking-tight">
            <Cpu className="w-6 h-6 text-purple-400" /> CanIRun AI — Hardware Fit &amp; Quantization Profiler
          </h1>
          <p className="text-xs text-gray-300">
            Open-source hardware inspector by Dr. Alvaro Cintas. Grades model fit, VRAM headroom, and token inference speed before downloading weights.
          </p>
        </div>

        <button className="px-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-xs font-mono font-bold text-gray-200 hover:border-purple-500/40 flex items-center gap-2 shrink-0">
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" /> Re-Scan Hardware Specs
        </button>
      </div>

      {/* 2. Detected Specs Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs">
        <div className="glass-card p-4 border-purple-500/20 space-y-1">
          <div className="text-gray-400 flex items-center justify-between">
            <span>CPU CORES</span>
            <Cpu className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-lg font-black text-white">{hardware.cpuModel}</div>
          <div className="text-[10px] text-gray-500">{hardware.cpuCores} Logical Cores</div>
        </div>

        <div className="glass-card p-4 border-purple-500/20 space-y-1">
          <div className="text-gray-400 flex items-center justify-between">
            <span>SYSTEM RAM</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-lg font-black text-white">{hardware.totalRamGB} GB DDR5</div>
          <div className="text-[10px] text-emerald-400">{hardware.availableRamGB} GB Free Available</div>
        </div>

        <div className="glass-card p-4 border-purple-500/20 space-y-1">
          <div className="text-gray-400 flex items-center justify-between">
            <span>GPU / ACCELERATOR</span>
            <Zap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg font-black text-white truncate">{hardware.gpuName}</div>
          <div className="text-[10px] text-cyan-400">{hardware.vramGB} GB VRAM ({hardware.backend})</div>
        </div>

        <div className="glass-card p-4 border-purple-500/20 space-y-1">
          <div className="text-gray-400 flex items-center justify-between">
            <span>FREE DISK SPACE</span>
            <HardDrive className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-lg font-black text-white">{hardware.freeStorageGB} GB NVMe Free</div>
          <div className="text-[10px] text-gray-500">Ready for GGUF model pulls</div>
        </div>
      </div>

      {/* 3. Interactive CanIRun Model & Quantization Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
        {/* Controls Panel */}
        <div className="lg:col-span-6 glass-card p-6 border-purple-500/20 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" /> Select Model &amp; Quantization Format
          </h3>

          <div className="space-y-2">
            <label className="text-gray-300 font-bold">Target Open-Weight Model:</label>
            <select
              value={selectedModelId}
              onChange={(e) => setSelectedModelId(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-purple-500/50"
            >
              {modelsCatalog.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.parameterSize} Params)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-gray-300 font-bold">Quantization Precision Level:</label>
            <div className="grid grid-cols-5 gap-2">
              {(['Q2_K', 'Q4_K_M', 'Q6_K', 'Q8_0', 'FP16'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => setSelectedQuant(q)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    selectedQuant === q
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg'
                      : 'bg-gray-950 border-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2 text-[11px]">
            <div className="text-gray-300 font-bold">Generated Ollama Pull Command:</div>
            <div className="p-2 rounded bg-black text-cyan-300 text-[10px] select-all">
              ollama run {selectedModel.id}:{selectedQuant.toLowerCase()}
            </div>
          </div>
        </div>

        {/* Verdict & Compatibility Results */}
        <div className="lg:col-span-6 glass-card p-6 border-purple-500/20 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase">CanIRun AI Compatibility Verdict</h3>
              <div className={`px-3 py-1 rounded-xl text-xs font-bold border flex items-center gap-1.5 ${verdictColor}`}>
                <IconV className="w-4 h-4" /> {verdict}
              </div>
            </div>

            {/* Progress Bars */}
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-gray-300">
                  <span>RAM Usage ({ramNeeded} GB / {hardware.availableRamGB} GB Available)</span>
                  <span className="font-bold">{ramFitRatio}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-gray-950 overflow-hidden border border-gray-800">
                  <div
                    className={`h-full rounded-full transition-all ${ramFitRatio > 90 ? 'bg-rose-500' : 'bg-purple-500'}`}
                    style={{ width: `${ramFitRatio}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-gray-300">
                  <span>VRAM Headroom ({vramNeeded} GB / {hardware.vramGB} GB Total VRAM)</span>
                  <span className="font-bold">{vramFitRatio}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-gray-950 overflow-hidden border border-gray-800">
                  <div
                    className={`h-full rounded-full transition-all ${vramFitRatio > 100 ? 'bg-rose-500' : 'bg-cyan-400'}`}
                    style={{ width: `${Math.min(100, vramFitRatio)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center pt-2">
              <div className="p-3 rounded-xl bg-gray-950 border border-gray-800">
                <div className="text-gray-400 text-[10px]">ESTIMATED INFERENCE SPEED</div>
                <div className="text-lg font-black text-cyan-300">{selectedModel.baseTokensPerSec} tok/s</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-950 border border-gray-800">
                <div className="text-gray-400 text-[10px]">RECOMMENDED QUANT</div>
                <div className="text-lg font-black text-purple-300">{selectedModel.recommendedQuant}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
