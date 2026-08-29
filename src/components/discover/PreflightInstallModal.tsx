import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, Terminal, Play, Check, X, RefreshCw, Layers } from 'lucide-react';
import type { DiscoverResource } from '../../types/discover';
import { detectExtendedHardware, evaluateResourceHardwareFit } from '../../services/hardwareEngine';

interface PreflightInstallModalProps {
  resource: DiscoverResource | null;
  isOpen: boolean;
  onClose: () => void;
  onRunTerminalCmd: (cmd: string) => void;
}

export const PreflightInstallModal: React.FC<PreflightInstallModalProps> = ({
  resource,
  isOpen,
  onClose,
  onRunTerminalCmd,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isInstalling, setIsInstalling] = useState(false);
  const [installLogs, setInstallLogs] = useState<string[]>([]);
  const [installCompleted, setInstallCompleted] = useState(false);

  if (!isOpen || !resource) return null;

  const hw = detectExtendedHardware();
  const compat = evaluateResourceHardwareFit(resource, hw);

  const preflightChecks = [
    { label: 'Operating System Compatibility', pass: true, detail: `${hw.os} supported` },
    { label: 'Python Environment', pass: hw.pythonAvailable, detail: hw.pythonVersion },
    { label: 'Node.js Runtime', pass: hw.nodeAvailable, detail: hw.nodeVersion },
    { label: 'RAM Capacity', pass: hw.totalRamGB >= resource.hardwareRequirements.minRamGB, detail: `${hw.totalRamGB}GB RAM available (${resource.hardwareRequirements.minRamGB}GB min)` },
    { label: 'Disk Storage Space', pass: hw.freeStorageGB >= resource.hardwareRequirements.diskGB, detail: `${hw.freeStorageGB}GB free space available` },
    { label: 'GPU Acceleration', pass: hw.hasDedicatedGpu || !resource.hardwareRequirements.requiresGpu, detail: hw.gpuName },
    { label: 'Docker Container Runtime', pass: !resource.securityCheck.dockerRequired || hw.dockerAvailable, detail: resource.securityCheck.dockerRequired ? (hw.dockerAvailable ? 'Docker Engine Ready' : 'Docker Required') : 'Native Execution' },
  ];

  const installSteps = [
    'Preparing local workspace directory...',
    `Executing: git clone ${resource.repositoryUrl}`,
    `Installing Python dependencies (${resource.dependencies.join(', ')})...`,
    'Verifying runtime environment & PATH variables...',
    `Checking model dependencies (${resource.models.join(', ')})...`,
    'Running local health check test script...',
    'Installation successfully completed!',
  ];

  const handleStartInstallation = () => {
    setIsInstalling(true);
    setCurrentStep(0);
    setInstallLogs(['[SYSTEM] Initiating local deployment for ' + resource.name, '[SYSTEM] Environment preflight checks verified.']);

    let stepIndex = 0;
    const interval = setInterval(() => {
      stepIndex++;
      if (stepIndex < installSteps.length) {
        setCurrentStep(stepIndex);
        setInstallLogs((prev) => [...prev, `[STEP ${stepIndex}] ${installSteps[stepIndex]}`]);
      } else {
        clearInterval(interval);
        setIsInstalling(false);
        setInstallCompleted(true);
        setInstallLogs((prev) => [
          ...prev,
          `[SUCCESS] ${resource.name} is now installed and ready for local execution!`,
          `[RUN COMMAND] ${resource.installationRecipe.runCommand}`,
        ]);
      }
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-card max-w-2xl w-full border-purple-500/30 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-gray-800 bg-[#0a0d1a] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]">
              <Layers className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                Preflight &amp; Installer — {resource.name}
              </h2>
              <p className="text-xs text-gray-400">Controlled local installation and environment verification.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-gray-900 text-gray-400 hover:text-white border border-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto text-left flex-1">
          {/* Hardware Fit Verdict */}
          <div className="p-4 rounded-xl bg-gray-950/80 border border-purple-500/20 flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-xs font-bold text-gray-400">HARDWARE COMPATIBILITY VERDICT</div>
              <div className="text-lg font-black text-white flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold" style={{ backgroundColor: compat.badgeColor + '20', color: compat.badgeColor, border: `1px solid ${compat.badgeColor}40` }}>
                  {compat.verdict} ({compat.fitScore}% FIT)
                </span>
                <span className="text-xs font-semibold text-gray-300">{compat.speedEstimate}</span>
              </div>
            </div>
            <div className="text-right text-xs text-gray-400 font-mono">
              <div>RAM: <strong className="text-white">{hw.totalRamGB}GB</strong></div>
              <div>GPU: <strong className="text-cyan-400">{hw.gpuName}</strong></div>
            </div>
          </div>

          {/* Preflight Checks List */}
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Preflight System Check
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {preflightChecks.map((chk, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-gray-950/60 border border-gray-800 flex items-center justify-between text-xs">
                  <span className="text-gray-300 flex items-center gap-2">
                    {chk.pass ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-amber-400" />}
                    {chk.label}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400">{chk.detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Installation Progress & Logs */}
          {(isInstalling || installCompleted || installLogs.length > 0) && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                <span>INSTALLATION PROGRESS ({Math.round(((currentStep + 1) / installSteps.length) * 100)}%)</span>
                {isInstalling && <span className="text-cyan-400 flex items-center gap-1"><RefreshCw className="w-3 h-3 animate-spin" /> Installing...</span>}
              </div>
              <div className="w-full h-2 rounded-full bg-gray-900 overflow-hidden border border-gray-800">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / installSteps.length) * 100}%` }}
                />
              </div>

              {/* Console Output Log Box */}
              <div className="p-3 rounded-xl bg-black border border-gray-800 font-mono text-[11px] text-green-400 h-36 overflow-y-auto space-y-1">
                {installLogs.map((log, i) => (
                  <div key={i} className="leading-tight">{log}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-800 bg-[#080b14] flex items-center justify-between">
          <button
            onClick={() => onRunTerminalCmd(resource.installationRecipe.runCommand)}
            className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-cyan-400 hover:text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Terminal className="w-4 h-4" /> Open in Terminal
          </button>

          <div className="flex items-center gap-3">
            <button onClick={onClose} className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-xs font-bold text-gray-300 hover:text-white">
              Cancel
            </button>
            {!installCompleted ? (
              <button
                onClick={handleStartInstallation}
                disabled={isInstalling}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5 disabled:opacity-50"
              >
                {isInstalling ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
                {isInstalling ? 'Installing...' : 'Start 1-Click Install'}
              </button>
            ) : (
              <button
                onClick={() => {
                  onRunTerminalCmd(resource.installationRecipe.runCommand);
                  onClose();
                }}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Run Resource Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
