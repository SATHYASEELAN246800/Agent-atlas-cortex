import React, { useState, useEffect } from 'react';
import {
  Settings as SettingsIcon,
  Save,
  Key,
  Cpu,
  CheckCircle2,
  RefreshCw,
  Sliders,
  Shield,
  Download,
  AlertTriangle,
  Brain,
  Lock,
  Layers,
  Sparkles
} from 'lucide-react';
import { getProviderConfig, saveProviderConfig, type AIProviderConfig } from '../../services/aiRouter';
import { discoverDynamicOllama, testGeminiCloudDiagnostics, type DynamicOllamaState, type DynamicGeminiState } from '../../services/platformService';

export const SettingsTab: React.FC = () => {
  const [subTab, setSubTab] = useState<'GENERAL' | 'AI_PROVIDERS' | 'OLLAMA' | 'GEMINI' | 'ROUTER' | 'PRIVACY' | 'EXPORT'>('AI_PROVIDERS');
  const [config, setConfig] = useState<AIProviderConfig>(getProviderConfig());
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Dynamic Ollama State
  const [ollamaState, setOllamaState] = useState<DynamicOllamaState | null>(null);
  const [isCheckingOllama, setIsCheckingOllama] = useState(false);

  // Dynamic Gemini State
  const [geminiState, setGeminiState] = useState<DynamicGeminiState | null>(null);
  const [isTestingGemini, setIsTestingGemini] = useState(false);

  // Perform dynamic Ollama check on load
  const runOllamaCheck = async () => {
    setIsCheckingOllama(true);
    const state = await discoverDynamicOllama();
    setOllamaState(state);
    setIsCheckingOllama(false);
  };

  // Perform Gemini cloud test
  const runGeminiTest = async () => {
    setIsTestingGemini(true);
    const state = await testGeminiCloudDiagnostics(config.geminiApiKey);
    setGeminiState(state);
    setIsTestingGemini(false);
  };

  useEffect(() => {
    runOllamaCheck();
  }, []);

  const handleSave = () => {
    saveProviderConfig(config);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportSanitizedConfig = () => {
    const sanitized = {
      ...config,
      geminiApiKey: '<REDACTED_SECRET>'
    };
    const blob = new Blob([JSON.stringify(sanitized, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'atlas-cortex-config-sanitized.json';
    a.click();
  };

  return (
    <div className="space-y-6 text-left pb-16 font-sans">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-gradient-to-r from-[#0a0c1c] via-[#121630] to-[#1c0c32] p-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 font-mono text-[10px] font-bold uppercase">
                System Control Plane &amp; Configuration
              </span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
              SETTINGS <span className="text-xs font-mono font-normal text-purple-400 uppercase tracking-widest px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30">System &amp; Preferences</span>
            </h1>
            <p className="text-xs text-gray-400 max-w-3xl leading-relaxed">
              Configure GEMINI_API_KEY environment credentials, dynamic local Ollama model endpoints, AI provider routing policies, and secret redaction preferences.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            {savedSuccess && (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Settings Saved!
              </span>
            )}
            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
            >
              <Save className="w-4 h-4" /> Save Settings
            </button>
          </div>
        </div>
      </div>

      {/* Main Settings Navigation & Sub-Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
        {/* Left Settings Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          <div className="glass-card p-3 border-purple-500/20 space-y-1">
            <div className="text-[10px] font-bold text-purple-400 uppercase px-2 py-1">Settings Categories</div>
            {[
              { id: 'AI_PROVIDERS', label: 'AI Providers & Keys', icon: Key },
              { id: 'OLLAMA', label: 'Ollama Dynamic Setup', icon: Cpu },
              { id: 'GEMINI', label: 'Gemini Cloud Setup', icon: Sparkles },
              { id: 'ROUTER', label: 'Model Router Rules', icon: Brain },
              { id: 'PRIVACY', label: 'Privacy & Governance', icon: Shield },
              { id: 'EXPORT', label: 'Config Backup & Export', icon: Download }
            ].map((item) => {
              const IconComp = item.icon;
              const isActive = subTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSubTab(item.id as any)}
                  className={`w-full px-3 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-purple-600/30 text-purple-300 border border-purple-500/50 shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-gray-900/60'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Settings Content Area */}
        <div className="lg:col-span-9 space-y-4">
          {/* SUB-TAB 1: AI PROVIDERS & KEYS */}
          {subTab === 'AI_PROVIDERS' && (
            <div className="space-y-4">
              <div className="glass-card p-6 border-purple-500/30 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                  <Key className="w-4 h-4 text-purple-400" /> Google Gemini Cloud Provider Credentials
                </h3>

                <div className="space-y-3 font-sans">
                  <div>
                    <label className="block text-gray-400 text-xs mb-1 font-mono">GEMINI_API_KEY Secret Reference</label>
                    <input
                      type="password"
                      value={config.geminiApiKey}
                      onChange={(e) => setConfig({ ...config, geminiApiKey: e.target.value })}
                      placeholder="Paste your GEMINI_API_KEY here..."
                      className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none font-mono text-xs focus:border-purple-500/50"
                    />
                    <span className="text-[10px] text-gray-500 mt-1 block font-mono">
                      Stored securely in local environment state. Masked &amp; redacted in all logs.
                    </span>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={runGeminiTest}
                      disabled={isTestingGemini}
                      className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold font-mono text-xs flex items-center gap-1.5 shadow-md"
                    >
                      {isTestingGemini ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                      {isTestingGemini ? 'Testing Gemini...' : 'Test Connection'}
                    </button>

                    {geminiState && (
                      <span className={`px-3 py-1 rounded text-[11px] font-mono font-bold ${
                        geminiState.status === 'CONNECTED'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                          : 'bg-rose-950 text-rose-300 border border-rose-500/40'
                      }`}>
                        {geminiState.status} ({geminiState.latencyMs}ms)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 border-cyan-500/30 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" /> Local Ollama Endpoint Settings
                </h3>

                <div className="space-y-3 font-sans">
                  <div>
                    <label className="block text-gray-400 text-xs mb-1 font-mono">Ollama Local API Endpoint</label>
                    <input
                      type="text"
                      value={config.ollamaEndpoint}
                      onChange={(e) => setConfig({ ...config, ollamaEndpoint: e.target.value })}
                      className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none font-mono text-xs"
                    />
                    <span className="text-[10px] text-gray-500 mt-1 block font-mono">
                      Default local endpoint http://localhost:11434 (no authentication required).
                    </span>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={runOllamaCheck}
                      disabled={isCheckingOllama}
                      className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold font-mono text-xs flex items-center gap-1.5 shadow-md"
                    >
                      {isCheckingOllama ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Cpu className="w-3.5 h-3.5" />}
                      {isCheckingOllama ? 'Detecting Ollama...' : 'Detect Ollama Runtime'}
                    </button>

                    {ollamaState && (
                      <span className={`px-3 py-1 rounded text-[11px] font-mono font-bold ${
                        ollamaState.isAvailable
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                          : 'bg-rose-950 text-rose-300 border border-rose-500/40'
                      }`}>
                        {ollamaState.isAvailable ? `ONLINE (${ollamaState.version})` : 'OLLAMA OFFLINE'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 2: OLLAMA DYNAMIC SETUP */}
          {subTab === 'OLLAMA' && (
            <div className="glass-card p-6 border-cyan-500/30 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" /> Dynamic Ollama Discovery &amp; Installed Models
              </h3>

              {ollamaState && ollamaState.isAvailable ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-gray-950 border border-gray-850 space-y-2">
                    <div className="font-bold text-white text-xs">Ollama Local API Details:</div>
                    <div className="text-gray-400 text-[11px]">Endpoint: {ollamaState.endpoint}</div>
                    <div className="text-gray-400 text-[11px]">API Version: GET /api/version &rarr; {ollamaState.version}</div>
                    <div className="text-cyan-300 text-[11px]">Latency: {ollamaState.latencyMs}ms</div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] text-gray-400 font-bold uppercase">Discovered Local Models (GET /api/tags):</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {ollamaState.installedModels.map((m) => (
                        <div key={m.name} className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-1">
                          <div className="font-bold text-white text-xs">{m.name}</div>
                          <div className="text-[10px] text-gray-400">{m.sizeGb} GB • {m.format}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 font-bold text-center">
                  Ollama local service is offline at http://localhost:11434. Please start Ollama locally.
                </div>
              )}
            </div>
          )}

          {/* SUB-TAB 3: CONFIG EXPORT & BACKUP */}
          {subTab === 'EXPORT' && (
            <div className="glass-card p-6 border-purple-500/30 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                <Download className="w-4 h-4 text-purple-400" /> Export Sanitized System Configuration
              </h3>

              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Exports all system routing policies, local Ollama endpoints, and provider settings into JSON format while automatically redacting sensitive secrets with <code className="text-purple-300">&lt;REDACTED_SECRET&gt;</code>.
              </p>

              <button
                onClick={handleExportSanitizedConfig}
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-2 shadow-lg"
              >
                <Download className="w-4 h-4" /> Download Sanitized Config (JSON)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
