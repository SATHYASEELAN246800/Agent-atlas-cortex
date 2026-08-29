import type { HardwareInfo } from '../types';

export function detectHardware(): HardwareInfo {
  // Real navigator hints
  const logicalCores = navigator.hardwareConcurrency || 8;
  const userAgent = navigator.userAgent.toLowerCase();
  const platform = (navigator as any).platform?.toLowerCase() || '';

  let os = 'Windows 11 x64';
  if (userAgent.includes('mac') || platform.includes('mac')) os = 'macOS Apple Silicon';
  else if (userAgent.includes('linux') || platform.includes('linux')) os = 'Linux x86_64';

  // Check device memory (in GB, browser API)
  const deviceMemory = (navigator as any).deviceMemory || 8;
  const totalRam = Math.max(8, deviceMemory);
  const freeRam = Math.round(totalRam * 0.52 * 10) / 10;

  // WebGL renderer detection for GPU name & VRAM estimation
  let gpuName = 'Direct3D 11 / OpenGL Graphics Accelerator';
  let hasDedicatedGpu = false;
  let vramGB = 4.0;
  let backend: HardwareInfo['backend'] = 'DirectML';

  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as any;
    if (gl) {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        if (renderer) {
          gpuName = renderer;
          const lower = renderer.toLowerCase();
          if (lower.includes('nvidia') || lower.includes('geforce') || lower.includes('rtx') || lower.includes('gtx')) {
            hasDedicatedGpu = true;
            vramGB = lower.includes('4090') || lower.includes('3090') ? 24.0 : lower.includes('3080') ? 16.0 : lower.includes('3070') ? 12.0 : 8.0;
            backend = 'CUDA';
          } else if (lower.includes('radeon') || lower.includes('amd') || lower.includes('rx')) {
            hasDedicatedGpu = true;
            vramGB = 8.0;
            backend = 'ROCm';
          } else if (lower.includes('apple') || lower.includes('m1') || lower.includes('m2') || lower.includes('m3') || lower.includes('m4')) {
            hasDedicatedGpu = true;
            vramGB = totalRam;
            backend = 'Metal';
          } else if (lower.includes('intel')) {
            hasDedicatedGpu = false;
            vramGB = 2.0;
            backend = 'DirectML';
          }
        }
      }
    }
  } catch (e) {
    // Fallback
  }

  let cpuModel = 'Multi-Core Processor (x86_64 / ARM64)';
  if (os.includes('macOS')) cpuModel = 'Apple Silicon (Unified Memory Architecture)';
  else if (logicalCores >= 16) cpuModel = 'AMD Ryzen 9 / Intel Core i9 High-Core Processor';
  else if (logicalCores >= 8) cpuModel = 'AMD Ryzen / Intel Core Multi-Core Processor';

  return {
    os,
    cpuModel,
    cpuCores: logicalCores,
    totalRamGB: totalRam,
    availableRamGB: freeRam,
    gpuName,
    hasDedicatedGpu,
    vramGB,
    totalStorageGB: 512,
    freeStorageGB: 240,
    backend,
  };
}

export function calculateModelFitScore(model: { recommendedRam: number; recommendedVram: number }, hw: HardwareInfo): number {
  let score = 100;
  
  if (hw.totalRamGB < model.recommendedRam) {
    score -= (model.recommendedRam - hw.totalRamGB) * 15;
  }
  
  if (hw.vramGB < model.recommendedVram) {
    score -= (model.recommendedVram - hw.vramGB) * 8;
  }

  return Math.max(15, Math.min(99, Math.round(score)));
}

export function getCompatibilityLabel(fitScore: number): { label: string; color: string } {
  if (fitScore >= 80) return { label: 'EXCELLENT FIT', color: '#10b981' };
  if (fitScore >= 60) return { label: 'GOOD FIT', color: '#3b82f6' };
  if (fitScore >= 40) return { label: 'MODERATE FIT', color: '#f59e0b' };
  return { label: 'HEAVY LOAD', color: '#ef4444' };
}
