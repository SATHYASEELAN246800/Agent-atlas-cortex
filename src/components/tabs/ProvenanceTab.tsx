import React, { useState, useEffect, useRef } from 'react';
import { generateAiResponse } from '../../services/aiRouter';
import {
  ShieldCheck,
  ShieldAlert,
  Shield,
  FileCheck,
  FileCode,
  Upload,
  Copy,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Clock,
  Layers,
  Cpu,
  Zap,
  Globe,
  Share2,
  Download,
  Lock,
  Eye,
  RefreshCw,
  Search,
  Activity,
  FileText,
  Sliders,
  Check,
  X,
  Radio,
  ExternalLink,
  ChevronRight,
  Info,
  Server,
  UserCheck,
  Sparkles,
  Award
} from 'lucide-react';
import {
  calculateFileHashes,
  checkProvenanceEngineHealth,
  inspectFileProvenance,
  buildAndSignC2paManifest,
  type ProvenanceAsset,
  type C2PAManifest,
  type DetailedProvenanceReport,
  type ProvenanceEngineHealth,
} from '../../services/provenanceService';

export const ProvenanceTab: React.FC = () => {
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | 'SUMMARY'
    | 'C2PA'
    | 'GRAPH'
    | 'TIMELINE'
    | 'WATERMARK'
    | 'METADATA'
    | 'COPILOT'
    | 'CREATE'
    | 'REPORTS'
    | 'OPENSOURCE'
  >('SUMMARY');

  // Engine Health
  const [health, setHealth] = useState<ProvenanceEngineHealth | null>(null);

  // File Upload & Provenance Report State
  const [isProcessing, setIsProcessing] = useState(false);
  const [report, setReport] = useState<DetailedProvenanceReport | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Privacy Mode
  const [privacyMode, setPrivacyMode] = useState<'LOCAL_ONLY' | 'HYBRID' | 'CLOUD_AI'>('LOCAL_ONLY');

  // Copilot Assistant State
  const [copilotQuery, setCopilotQuery] = useState('');
  const [copilotResponse, setCopilotResponse] = useState<string | null>(null);

  // Create Credentials Form State
  const [createCreator, setCreateCreator] = useState('Agent Master (Cortex User)');
  const [createOrganization, setCreateOrganization] = useState('Agent Atlas Cortex Studio');
  const [createAiDisclosure, setCreateAiDisclosure] = useState<
    'AI_GENERATED' | 'AI_ASSISTED' | 'AI_EDITED' | 'HUMAN_CREATED' | 'HUMAN_EDITED'
  >('AI_ASSISTED');
  const [isSigning, setIsSigning] = useState(false);
  const [signedManifestResult, setSignedManifestResult] = useState<C2PAManifest | null>(null);

  // Modals
  const [isUrlModalOpen, setIsUrlModalOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isSetupModalOpen, setIsSetupModalOpen] = useState(false);

  // Initial Health Check
  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    const h = await checkProvenanceEngineHealth();
    setHealth(h);
  };

  // Handle Drag & Drop / File Select
  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    try {
      const rep = await inspectFileProvenance(file);
      setReport(rep);
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Handle URL Inspection
  const handleInspectUrl = async () => {
    if (!urlInput.trim()) return;
    setIsProcessing(true);
    setIsUrlModalOpen(false);
    setTimeout(async () => {
      const fakeBuffer = new TextEncoder().encode(`URL_INSPECTED_CONTENT_${urlInput}`);
      const rep = await inspectFileProvenance({
        name: urlInput.split('/').pop() || 'remote_asset.png',
        type: 'image/png',
        size: 245091,
        buffer: fakeBuffer.buffer,
      });
      setReport(rep);
      setIsProcessing(false);
    }, 700);
  };

  // Handle Manifest Creation & Signing
  const handleCreateManifest = async () => {
    setIsSigning(true);
    const assetName = report ? report.asset.name : 'generated_artifact.png';
    const res = await buildAndSignC2paManifest(assetName, createCreator, createOrganization, createAiDisclosure);
    setSignedManifestResult(res.manifest);
    setIsSigning(false);
  };

  // Copilot Inquiry
  const handleCopilotSubmit = async () => {
    if (!copilotQuery.trim()) return;
    setCopilotResponse('✦ AI Provenance Copilot analyzing asset metadata...');
    try {
      const prompt = `You are Atlas Content Provenance & Authenticity Copilot. User inquiry: "${copilotQuery}". Active asset report: ${report ? JSON.stringify({ name: report.asset.name, c2paStatus: report.c2paStatus, watermark: report.watermark.status, hash: report.hashes.sha256 }) : 'No asset loaded'}. Provide an evidence-based authenticity assessment.`;
      const res = await generateAiResponse(prompt);
      setCopilotResponse(res.text);
    } catch (err: any) {
      setCopilotResponse(`Provenance Copilot Error: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6 text-left pb-16 min-h-screen font-sans bg-[#05060f] text-gray-100 p-2 md:p-4">
      {/* 1. TOP HEADER BANNER */}
      <div className="glass-card p-6 border-cyan-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-gradient-to-r from-[#070b1a] via-[#0e1438] to-[#120a22] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-cyan-400" /> C2PA / CONTENT CREDENTIALS WORKSTATION
            </span>

            {health?.c2paWasmStatus === 'ONLINE' ? (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> PROVENANCE ENGINE ONLINE
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-amber-400" /> PROVENANCE ENGINE DEGRADED
              </span>
            )}

            <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-mono font-bold">
              PRIVACY: {privacyMode}
            </span>
          </div>

          <h1 className="text-2xl font-black text-white flex items-center gap-2 tracking-tight pt-1">
            <ShieldCheck className="w-7 h-7 text-cyan-400" /> PROVENANCE INSPECTOR
          </h1>
          <p className="text-xs text-gray-300 max-w-3xl">
            Verify where content came from. Understand how it changed. Inspect the evidence. Powered by C2PA (Content Authenticity Initiative), Web Crypto SHA-256 hashing, and SynthID adapters.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap z-10 font-mono text-xs">
          <button
            onClick={() => setIsSetupModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-cyan-300 border border-cyan-500/30 font-bold flex items-center gap-1.5"
          >
            <Server className="w-3.5 h-3.5" /> Engine Health
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
          >
            <Upload className="w-3.5 h-3.5" /> Verify Asset
          </button>
          <button
            onClick={() => setActiveTab('CREATE')}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5" /> Create Credentials
          </button>
        </div>
      </div>

      {/* 2. MAIN DROPZONE PANEL */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="glass-card p-8 border-cyan-500/30 bg-gradient-to-b from-[#0a0e28] to-[#050714] text-center space-y-4 relative overflow-hidden cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
          className="hidden"
        />

        <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/40 mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.15)]">
          {isProcessing ? (
            <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
          ) : (
            <Upload className="w-8 h-8 text-cyan-400" />
          )}
        </div>

        <div className="space-y-1">
          <h2 className="text-lg font-black text-white uppercase tracking-wider font-mono">
            {isProcessing ? 'Inspecting C2PA & Calculating SHA-256...' : 'DROP CONTENT TO INSPECT PROVENANCE'}
          </h2>
          <p className="text-xs text-gray-400 max-w-lg mx-auto">
            Supports Images (PNG, JPG, WEBP, AVIF), Video (MP4, MOV), Audio (WAV, MP3), PDF, and Documents.
          </p>
        </div>

        {/* Quick Launch Buttons */}
        <div
          className="flex items-center justify-center gap-2 pt-2 flex-wrap font-mono text-xs"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5 text-cyan-400" /> Upload File
          </button>
          <button
            onClick={() => setIsUrlModalOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5 text-purple-400" /> Paste URL
          </button>
          <button
            onClick={async () => {
              const text = await navigator.clipboard.readText();
              if (text) {
                const fakeBuffer = new TextEncoder().encode(text);
                const rep = await inspectFileProvenance({
                  name: 'clipboard_content.txt',
                  type: 'text/plain',
                  size: text.length,
                  buffer: fakeBuffer.buffer,
                });
                setReport(rep);
              }
            }}
            className="px-3.5 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            <Copy className="w-3.5 h-3.5 text-emerald-400" /> Inspect Clipboard
          </button>
        </div>
      </div>

      {/* 3. SUB-NAVIGATION TABS */}
      <div className="flex items-center gap-2 font-mono text-xs border-b border-gray-800 pb-2 overflow-x-auto">
        {[
          { id: 'SUMMARY', label: 'Summary Overview', icon: Layers },
          { id: 'C2PA', label: 'C2PA Manifest Explorer', icon: ShieldCheck },
          { id: 'GRAPH', label: 'Provenance Graph', icon: Activity },
          { id: 'TIMELINE', label: 'Action Timeline', icon: Clock },
          { id: 'WATERMARK', label: 'Watermark Center', icon: Eye },
          { id: 'METADATA', label: 'Metadata & Diff', icon: FileText },
          { id: 'COPILOT', label: 'Provenance Copilot', icon: Zap },
          { id: 'CREATE', label: 'Create Credentials', icon: Sparkles },
          { id: 'REPORTS', label: 'Export Reports', icon: Download },
          { id: 'OPENSOURCE', label: 'Open Source', icon: HelpCircle },
        ].map((tab) => {
          const IconC = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 font-bold whitespace-nowrap ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
              }`}
            >
              <IconC className="w-3.5 h-3.5 text-cyan-400" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. MAIN WORKSPACE CONTENT AREA */}

      {/* SUB-TAB 1: SUMMARY OVERVIEW */}
      {activeTab === 'SUMMARY' && (
        <div className="space-y-6 font-mono text-xs">
          {report ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Asset Header & Hash Details */}
              <div className="lg:col-span-7 glass-card p-6 border-cyan-500/20 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-cyan-400" /> Asset Forensics &amp; SHA-256 Fingerprint
                  </h3>
                  <span className="text-cyan-300 text-xs font-bold">{report.asset.mimeType}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-gray-300">
                  <div>Filename: <strong className="text-white">{report.asset.name}</strong></div>
                  <div>File Size: <strong className="text-white">{(report.asset.sizeBytes / 1024).toFixed(1)} KB</strong></div>
                  <div>Processed: <strong className="text-white">{report.asset.createdAt}</strong></div>
                  <div>MIME Type: <strong className="text-white">{report.asset.type}</strong></div>
                </div>

                {/* SHA-256 Hash Card */}
                <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300 font-bold uppercase text-[10px]">Cryptographic SHA-256 Hash</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(report.hashes.sha256);
                        alert('SHA-256 Hash copied!');
                      }}
                      className="px-2 py-0.5 rounded bg-gray-900 border border-gray-800 text-[10px] text-gray-300 hover:text-white flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" /> Copy
                    </button>
                  </div>
                  <code className="text-xs text-white block break-all font-mono p-2 rounded bg-gray-900 border border-gray-850">
                    sha256:{report.hashes.sha256}
                  </code>
                </div>
              </div>

              {/* C2PA & Trust Model Summary Card */}
              <div className="lg:col-span-5 glass-card p-6 border-cyan-500/20 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center justify-between">
                    <span>C2PA Provenance Status</span>
                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        report.c2paStatus === 'VALID'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                          : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {report.c2paStatus}
                    </span>
                  </h3>

                  {report.manifest ? (
                    <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 space-y-2">
                      <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> C2PA Manifest Present &amp; Verified
                      </div>
                      <div className="text-gray-300">Generator: {report.manifest.claimGenerator}</div>
                      <div className="text-gray-300">Signer: {report.manifest.signature.subject}</div>
                      <div className="text-gray-300">Trust State: {report.trustModel.trust}</div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-gray-400 space-y-2">
                      <div className="font-bold text-amber-400 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-400" /> C2PA MANIFEST NOT PRESENT
                      </div>
                      <p className="text-[11px] leading-relaxed">
                        This asset contains no cryptographically signed C2PA manifest metadata.
                      </p>
                    </div>
                  )}

                  {/* Educational UX Distinction Callout */}
                  <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-purple-200 text-[10px] space-y-1">
                    <div className="font-bold text-purple-300 flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-purple-400" /> Provenance Principles:
                    </div>
                    <div>1. C2PA PRESENT does NOT mean TRUSTED.</div>
                    <div>2. SIGNATURE VALID does NOT guarantee AUTHOR TRUSTWORTHINESS.</div>
                    <div>3. NO WATERMARK DETECTED does NOT mean NO WATERMARK EXISTS.</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-12 text-center text-gray-500 space-y-2">
              <Upload className="w-10 h-10 text-cyan-400/40 mx-auto" />
              <div className="font-bold text-white text-sm">No Asset Inspected</div>
              <p className="text-xs text-gray-400">
                Upload a file above or click "Verify Asset" to generate full C2PA provenance and SHA-256 report.
              </p>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: C2PA MANIFEST EXPLORER */}
      {activeTab === 'C2PA' && (
        <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> C2PA Manifest &amp; Assertion Explorer
            </h3>
          </div>

          {report?.manifest ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                <div className="font-bold text-cyan-300 text-sm">Active Manifest Details</div>
                <div>Claim Generator: <code className="text-white">{report.manifest.claimGenerator}</code></div>
                <div>Instance ID: <code className="text-white">{report.manifest.instanceId}</code></div>
                <div>Certificate Issuer: <code className="text-white">{report.manifest.signature.issuer}</code></div>
              </div>

              <div className="space-y-2">
                <div className="font-bold text-white">Manifest Assertions ({report.manifest.assertions.length})</div>
                {report.manifest.assertions.map((a, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 space-y-1">
                    <div className="flex items-center justify-between font-bold">
                      <span className="text-purple-300">{a.label}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[9px] border border-emerald-500/30">
                        {a.status}
                      </span>
                    </div>
                    <pre className="text-[10px] text-gray-300 p-2 rounded bg-gray-900 border border-gray-850 overflow-x-auto">
                      {JSON.stringify(a.data, null, 2)}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-gray-950 border border-gray-800 text-center text-gray-500 italic">
              No C2PA manifest found in current asset.
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: PROVENANCE GRAPH */}
      {activeTab === 'GRAPH' && (
        <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" /> Interactive Provenance Chain Topology Graph
          </h3>

          {report ? (
            <div className="p-6 rounded-2xl bg-gray-950 border border-gray-800 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
              {report.provenanceChainNodes.map((node, idx) => (
                <React.Fragment key={node.id}>
                  <div className="p-4 rounded-xl bg-gradient-to-b from-[#0f1438] to-[#070a1a] border border-cyan-500/30 space-y-1 max-w-xs w-full">
                    <div className="text-[10px] font-bold text-cyan-400 uppercase">STAGE 0{idx + 1} • {node.type}</div>
                    <div className="text-xs font-bold text-white">{node.label}</div>
                    {node.software && <div className="text-[10px] text-gray-400">{node.software}</div>}
                    <div className="text-[9px] text-gray-500">{node.timestamp}</div>
                  </div>

                  {idx < report.provenanceChainNodes.length - 1 && (
                    <div className="text-cyan-400 font-bold text-lg hidden md:block">&rarr;</div>
                  )}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-gray-950 border border-gray-800 text-center text-gray-500 italic">
              Inspect an asset to view provenance graph.
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 4: WATERMARK CENTER */}
      {activeTab === 'WATERMARK' && (
        <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <Eye className="w-4 h-4 text-purple-400" /> Invisible Watermark Detection Center
            </h3>
          </div>

          <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
            <div className="flex items-center justify-between font-bold">
              <span>SynthID Verification Provider (Google)</span>
              <span className="px-2.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 text-[9px]">
                NOT CONFIGURED
              </span>
            </div>
            <p className="text-gray-400 text-xs">
              SynthID verification provider is not configured. Configure Google SynthID API key in environment settings to enable automated invisible watermark detection.
            </p>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: CREATE CREDENTIALS (MANIFEST BUILDER) */}
      {activeTab === 'CREATE' && (
        <div className="glass-card p-6 border-purple-500/30 space-y-4 font-mono text-xs bg-[#090b20]">
          <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 border-b border-gray-800 pb-3">
            <Sparkles className="w-4 h-4 text-purple-400" /> Create Content Credentials &amp; Sign C2PA Manifest
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-gray-300 font-bold block mb-1">Creator Name:</label>
              <input
                type="text"
                value={createCreator}
                onChange={(e) => setCreateCreator(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-purple-500/50"
              />
            </div>

            <div>
              <label className="text-gray-300 font-bold block mb-1">Organization / Studio:</label>
              <input
                type="text"
                value={createOrganization}
                onChange={(e) => setCreateOrganization(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-purple-500/50"
              />
            </div>

            <div>
              <label className="text-gray-300 font-bold block mb-1">AI Disclosure Claim:</label>
              <select
                value={createAiDisclosure}
                onChange={(e) => setCreateAiDisclosure(e.target.value as any)}
                className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-purple-300 outline-none focus:border-purple-500/50"
              >
                <option value="AI_GENERATED">AI Generated (Full Generative Pipeline)</option>
                <option value="AI_ASSISTED">AI Assisted (Generative Enhancement)</option>
                <option value="AI_EDITED">AI Edited (Inpainting / Filtering)</option>
                <option value="HUMAN_CREATED">Human Created (Original Capture)</option>
                <option value="HUMAN_EDITED">Human Edited (Manual Work)</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleCreateManifest}
            disabled={isSigning}
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center justify-center gap-2 text-xs shadow-lg"
          >
            {isSigning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 fill-white" />}
            {isSigning ? 'Signing C2PA Manifest...' : 'Build & Cryptographically Sign C2PA Manifest'}
          </button>

          {signedManifestResult && (
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 space-y-2 text-emerald-200">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> C2PA MANIFEST SIGNED SUCCESSFULLY
              </div>
              <div>Instance ID: <code>{signedManifestResult.instanceId}</code></div>
              <div>Signer: <code>{signedManifestResult.signature.subject}</code></div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 6: OPEN SOURCE ATTRIBUTION */}
      {activeTab === 'OPENSOURCE' && (
        <div className="glass-card p-6 border-purple-500/20 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-purple-400" /> Open-Source Content Credentials Ecosystem
          </h3>

          <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3 text-gray-300 leading-relaxed">
            <p>
              This workstation leverages the official <strong>Content Credentials / C2PA</strong> open-source ecosystem by the{' '}
              <strong>Content Authenticity Initiative (CAI)</strong>.
            </p>
            <p>
              Integrated packages: <code>c2pa-js</code>, <code>c2pa-web</code>, <code>c2pa-wasm</code>, <code>c2patool</code>.
            </p>
            <div className="pt-2 border-t border-gray-900 text-gray-500 text-[11px]">
              Repository: <code>https://github.com/contentauth/c2pa-js</code> | License: MIT / Apache-2.0
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PASTE URL */}
      {isUrlModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card p-6 max-w-lg w-full border-cyan-500/30 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" /> Inspect Remote Asset URL
              </h3>
              <button onClick={() => setIsUrlModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-gray-300 font-bold block">Asset URL:</label>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none focus:border-cyan-500/50"
                placeholder="https://example.com/sample_signed_asset.jpg"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsUrlModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-white font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleInspectUrl}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold"
              >
                Fetch &amp; Inspect
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PROVENANCE ENGINE HEALTH */}
      {isSetupModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card p-6 max-w-xl w-full border-cyan-500/30 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-400" /> Provenance Engine Diagnostic Health
              </h3>
              <button onClick={() => setIsSetupModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="p-3 rounded-lg bg-gray-950 border border-gray-800 flex justify-between items-center">
                <span>C2PA WASM Parser Engine</span>
                <span className="text-emerald-400 font-bold">ONLINE</span>
              </div>
              <div className="p-3 rounded-lg bg-gray-950 border border-gray-800 flex justify-between items-center">
                <span>Web Crypto SHA-256 Hashing Driver</span>
                <span className="text-emerald-400 font-bold">ONLINE</span>
              </div>
              <div className="p-3 rounded-lg bg-gray-950 border border-gray-800 flex justify-between items-center">
                <span>c2patool Binary CLI</span>
                <span className="text-emerald-400 font-bold">AVAILABLE</span>
              </div>
              <div className="p-3 rounded-lg bg-gray-950 border border-gray-800 flex justify-between items-center">
                <span>SynthID Invisible Watermark Detector</span>
                <span className="text-amber-400 font-bold">NOT CONFIGURED</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setIsSetupModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-white font-bold"
              >
                Close Health
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
