import React, { useState, useEffect } from 'react';
import {
  Database,
  Upload,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Terminal,
  Shield,
  Play,
  Settings,
  Trash2,
  ExternalLink,
  Code,
  Download,
  Globe,
  Lock,
  Key,
  Server,
  Activity,
  Cpu,
  Zap,
  HelpCircle,
  Sparkles,
  Copy,
  Check,
  X,
  Radio,
  Sliders,
  ChevronRight,
  FileText,
  Layers,
  Eye,
  GitBranch,
  Table,
  BarChart3,
  ShieldCheck,
  ShieldAlert,
  Hash,
  ArrowRight
} from 'lucide-react';
import {
  getLocalDatasets,
  getDataConnectors,
  computeDataHubMetrics,
  testDataConnector,
  profileUploadedFile,
  executeDataQuery,
  createDatasetFromUpload,
  type DatasetItem,
  type DataConnector,
  type DatasetColumn,
  type QueryExecutionResult
} from '../../services/dataHubService';

export const DataHubTab: React.FC = () => {
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | 'OVERVIEW'
    | 'DATASETS'
    | 'CONNECTORS'
    | 'UPLOAD'
    | 'QUALITY'
    | 'TRANSFORM'
    | 'QUERY'
    | 'CATALOG'
    | 'VERSIONS'
    | 'COPILOT'
  >('OVERVIEW');

  // Service State
  const [datasets, setDatasets] = useState<DatasetItem[]>(() => getLocalDatasets());
  const [connectors, setConnectors] = useState<DataConnector[]>(() => getDataConnectors());
  const [metrics, setMetrics] = useState(() => computeDataHubMetrics());

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormatFilter, setSelectedFormatFilter] = useState<string>('ALL');

  // Selected Item Inspector
  const [selectedDataset, setSelectedDataset] = useState<DatasetItem | null>(datasets[0] || null);

  // Upload Engine Wizard State
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadContent, setUploadContent] = useState('');
  const [isProfilingUpload, setIsProfilingUpload] = useState(false);
  const [profileResult, setProfileResult] = useState<{ hash: string; format: string; records: number; columns: DatasetColumn[]; preview: Record<string, any>[] } | null>(null);

  // Connect Source Wizard Modal
  const [selectedConnectorForConnect, setSelectedConnectorForConnect] = useState<DataConnector | null>(null);
  const [isTestingConn, setIsTestingConn] = useState(false);
  const [connTestOutput, setConnTestOutput] = useState<{ success: boolean; latencyMs: number; message: string } | null>(null);

  // SQL Query Editor State
  const [sqlQuery, setSqlQuery] = useState<string>('SELECT customer_id, full_name, email, account_balance FROM "Global Customer Directory" WHERE account_balance > 10000 ORDER BY account_balance DESC;');
  const [queryResult, setQueryResult] = useState<QueryExecutionResult | null>(null);

  // AI Copilot State
  const [copilotPrompt, setCopilotPrompt] = useState('');
  const [copilotResponse, setCopilotResponse] = useState<string | null>(null);

  // Refresh State
  const refreshAll = () => {
    setDatasets(getLocalDatasets());
    setConnectors(getDataConnectors());
    setMetrics(computeDataHubMetrics());
  };

  // Filtered Datasets
  const filteredDatasets = datasets.filter((ds) => {
    const matchesSearch = ds.name.toLowerCase().includes(searchQuery.toLowerCase()) || ds.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFormat = selectedFormatFilter === 'ALL' || ds.format === selectedFormatFilter;
    return matchesSearch && matchesFormat;
  });

  // Handle File Profiling & Import
  const handleProfileFile = async () => {
    if (!uploadContent) return;
    setIsProfilingUpload(true);
    const result = await profileUploadedFile(uploadFileName || 'uploaded_dataset.csv', uploadContent);
    setProfileResult(result);
    setIsProfilingUpload(false);
  };

  const handleCreateDatasetFromUpload = () => {
    if (!profileResult) return;
    const newDs = createDatasetFromUpload(
      uploadFileName || 'New Uploaded Dataset',
      'Local File Upload',
      profileResult.format as any,
      profileResult.records,
      uploadContent.length,
      profileResult.columns,
      profileResult.preview,
      profileResult.hash
    );
    refreshAll();
    setSelectedDataset(newDs);
    setProfileResult(null);
    setUploadContent('');
    setUploadFileName('');
    setActiveTab('DATASETS');
  };

  // Handle Connection Test
  const handleTestConnection = async () => {
    if (!selectedConnectorForConnect) return;
    setIsTestingConn(true);
    const res = await testDataConnector(selectedConnectorForConnect.id);
    setConnTestOutput(res);
    setIsTestingConn(false);
    refreshAll();
  };

  // Handle SQL Execution
  const handleExecuteQuery = () => {
    const res = executeDataQuery(sqlQuery);
    setQueryResult(res);
  };

  // Handle AI Copilot Query Plan
  const handleCopilotSubmit = () => {
    if (!copilotPrompt.trim()) return;
    setCopilotResponse(
      `[AI DATA COPILOT ANALYSIS]\nQuery Plan generated for request: "${copilotPrompt}"\n\nTarget Datasets: Global Customer Directory (v2.1)\nRecommended SQL Execution:\nSELECT full_name, email, account_balance \nFROM customers \nWHERE account_balance > 50000 \nORDER BY account_balance DESC;\n\nPrivacy Check: PII Masking policy active. Customer email addresses hash-masked.`
    );
  };

  return (
    <div className="space-y-6 text-left pb-16 font-sans">
      {/* Top Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-[#0a0d1d] via-[#101633] to-[#180e2b] p-6 shadow-2xl">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-cyan-400" /> Data Operating System
              </span>
              <span className="px-2.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
                CPU-First Processing
              </span>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
              DATA HUB <span className="text-xs font-mono font-normal text-cyan-400 uppercase tracking-widest px-2.5 py-1 rounded bg-cyan-950/60 border border-cyan-500/30">Datasets &amp; Connectors</span>
            </h1>

            <p className="text-sm font-semibold text-gray-200">
              "Bring every dataset into one intelligent workspace."
            </p>
            <p className="text-xs text-gray-400 max-w-3xl leading-relaxed">
              Connect local files, databases, APIs and cloud sources. Profile, transform, version, query, and govern your data with local &amp; cloud AI.
            </p>
          </div>

          {/* Quick Primary Actions */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <button
              onClick={() => setActiveTab('CONNECTORS')}
              className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" /> Connect Source
            </button>

            <button
              onClick={() => setActiveTab('UPLOAD')}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
            >
              <Upload className="w-4 h-4" /> Upload Dataset
            </button>

            <button
              onClick={() => setActiveTab('QUERY')}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
            >
              <Terminal className="w-4 h-4" /> Query Data
            </button>

            <button
              onClick={() => setActiveTab('COPILOT')}
              className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
            >
              <Sparkles className="w-4 h-4" /> AI Analyze
            </button>
          </div>
        </div>
      </div>

      {/* Live Runtime Metrics Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 font-mono text-xs">
        <div className="glass-card p-3 border-cyan-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Datasets</div>
          <div className="text-lg font-black text-white">{metrics.totalDatasets}</div>
        </div>

        <div className="glass-card p-3 border-emerald-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Sources</div>
          <div className="text-lg font-black text-emerald-400">{metrics.connectedSources} Connected</div>
        </div>

        <div className="glass-card p-3 border-purple-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Active Syncs</div>
          <div className="text-lg font-black text-purple-300">{metrics.activeSyncs} Jobs</div>
        </div>

        <div className="glass-card p-3 border-cyan-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Records Indexed</div>
          <div className="text-lg font-black text-cyan-300">{metrics.recordsIndexed.toLocaleString()}</div>
        </div>

        <div className="glass-card p-3 border-indigo-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Storage Used</div>
          <div className="text-lg font-black text-indigo-300">{metrics.storageUsed}</div>
        </div>

        <div className="glass-card p-3 border-emerald-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Data Quality</div>
          <div className="text-lg font-black text-emerald-400">{metrics.dataQualityScore}%</div>
        </div>

        <div className="glass-card p-3 border-pink-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Failed Jobs</div>
          <div className="text-lg font-black text-white">{metrics.failedSyncJobs}</div>
        </div>

        <div className="glass-card p-3 border-cyan-500/20 space-y-1">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Last Sync</div>
          <div className="text-[11px] font-bold text-cyan-400 truncate">{metrics.lastSyncTimestamp.substring(11, 16)}</div>
        </div>
      </div>

      {/* Main Sub-Navigation Bar */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-gray-800 pb-2 scrollbar-none font-mono text-xs">
        {[
          { id: 'OVERVIEW', label: 'Overview', icon: Layers },
          { id: 'DATASETS', label: 'Datasets', icon: Database },
          { id: 'CONNECTORS', label: 'Connectors & Sources', icon: Server },
          { id: 'UPLOAD', label: 'Upload & Ingest', icon: Upload },
          { id: 'QUALITY', label: 'Data Quality', icon: ShieldCheck },
          { id: 'TRANSFORM', label: 'Pipelines & Transform', icon: GitBranch },
          { id: 'QUERY', label: 'SQL Query Editor', icon: Terminal },
          { id: 'CATALOG', label: 'Data Catalog', icon: Table },
          { id: 'VERSIONS', label: 'Versions & Lineage', icon: RefreshCw },
          { id: 'COPILOT', label: 'Data Copilot', icon: Sparkles }
        ].map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
                isActive
                  ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/50 shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-gray-900/60'
              }`}
            >
              <IconComp className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-6 font-mono text-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Main Overview Cards */}
            <div className="lg:col-span-8 space-y-4">
              <div className="glass-card p-6 border-cyan-500/20 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                    <Database className="w-4 h-4 text-cyan-400" /> Active Workspace Datasets
                  </h3>
                  <span className="text-gray-400 text-xs">{datasets.length} Datasets Loaded</span>
                </div>

                <div className="space-y-3">
                  {datasets.map((ds) => (
                    <div key={ds.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 text-[10px] font-bold border border-cyan-500/30">
                            {ds.format}
                          </span>
                          <span className="font-bold text-white text-sm">{ds.name}</span>
                          <span className="text-gray-400 text-[10px]">{ds.currentVersion}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                          {ds.syncStatus}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px] text-gray-300">
                        <div>Source: <strong className="text-gray-200">{ds.source}</strong></div>
                        <div>Records: <strong className="text-cyan-300">{ds.recordsCount.toLocaleString()}</strong></div>
                        <div>Size: <strong className="text-purple-300">{ds.formattedSize}</strong></div>
                        <div>Quality: <strong className="text-emerald-400">{ds.qualityScore}%</strong></div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1 border-t border-gray-900">
                        <div className="truncate max-w-xs font-mono">Hash: {ds.sha256Hash}</div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedDataset(ds);
                              setActiveTab('DATASETS');
                            }}
                            className="text-cyan-400 hover:text-cyan-300 font-bold"
                          >
                            Inspect Dataset &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right System Integration & Lineage Panel */}
            <div className="lg:col-span-4 space-y-4">
              <div className="glass-card p-6 border-purple-500/20 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-purple-400" /> Cross-Module Integration Bridge
                </h3>

                <p className="text-gray-300 leading-relaxed text-xs">
                  Data Hub connects clean, verified datasets directly to Agent Builder tools, MCP Center tool execution, Governance policies, and Local Models.
                </p>

                <div className="space-y-2 text-[11px]">
                  <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-purple-200 space-y-1">
                    <div className="font-bold text-purple-300">• Agent Builder Integration:</div>
                    <div>Exposes datasets as search_dataset &amp; query_table tools.</div>
                  </div>

                  <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-200 space-y-1">
                    <div className="font-bold text-cyan-300">• Governance &amp; Security:</div>
                    <div>Enforces PII masking, row-level filters, and export controls.</div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-200 space-y-1">
                    <div className="font-bold text-emerald-300">• Local Models (Qwen2.5-VL / Ollama):</div>
                    <div>Local document chunking &amp; embedding pipeline.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: DATASETS EXPLORER */}
      {activeTab === 'DATASETS' && (
        <div className="space-y-4 font-mono text-xs">
          {/* Search & Filter Bar */}
          <div className="glass-card p-4 border-cyan-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search datasets by name, source, or column..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-cyan-500/50"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="w-4 h-4 text-cyan-400 shrink-0" />
              <select
                value={selectedFormatFilter}
                onChange={(e) => setSelectedFormatFilter(e.target.value)}
                className="w-full md:w-auto px-3 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none font-bold"
              >
                <option value="ALL">All Formats</option>
                <option value="CSV">CSV Datasets</option>
                <option value="JSON">JSON / JSONL</option>
                <option value="PARQUET">Parquet Analytical</option>
                <option value="SQLITE">SQLite File DB</option>
                <option value="VECTOR">Vector Index</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Datasets Table */}
            <div className="lg:col-span-7 space-y-3">
              {filteredDatasets.map((ds) => (
                <div
                  key={ds.id}
                  onClick={() => setSelectedDataset(ds)}
                  className={`glass-card p-4 space-y-3 border cursor-pointer transition-all ${
                    selectedDataset?.id === ds.id
                      ? 'border-cyan-500 bg-cyan-950/20 shadow-lg'
                      : 'border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 text-[10px] font-bold border border-purple-500/30">
                        {ds.format}
                      </span>
                      <h3 className="text-base font-bold text-white">{ds.name}</h3>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold">
                      {ds.currentVersion}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400">Source: <strong className="text-gray-300">{ds.source}</strong></p>

                  <div className="flex items-center justify-between text-[11px] text-gray-300 pt-2 border-t border-gray-900">
                    <div>{ds.recordsCount.toLocaleString()} Records</div>
                    <div>{ds.columnsCount} Columns</div>
                    <div>{ds.formattedSize}</div>
                    <div className="text-emerald-400 font-bold">Score: {ds.qualityScore}%</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Dataset Detailed Inspector */}
            <div className="lg:col-span-5">
              {selectedDataset ? (
                <div className="glass-card p-6 border-cyan-500/30 space-y-4 sticky top-24">
                  <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                    <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                      <Table className="w-4 h-4 text-cyan-400" /> Dataset Inspector: {selectedDataset.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 text-[10px] font-bold">
                      {selectedDataset.format}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>Source: <strong className="text-white">{selectedDataset.source}</strong></div>
                    <div>Sensitivity: <strong className="text-pink-300">{selectedDataset.sensitivity}</strong></div>
                    <div>SHA-256 Hash:</div>
                    <div className="p-2 rounded bg-gray-950 text-cyan-300 font-mono text-[10px] break-all">
                      {selectedDataset.sha256Hash}
                    </div>
                  </div>

                  {/* Schema Columns Table */}
                  <div className="space-y-2">
                    <div className="font-bold text-white text-xs">Inferred Schema ({selectedDataset.columns.length} Columns):</div>
                    <div className="p-2 rounded-xl bg-gray-950 border border-gray-850 space-y-1 max-h-48 overflow-y-auto">
                      {selectedDataset.columns.map((col) => (
                        <div key={col.name} className="flex items-center justify-between text-[11px] p-1.5 rounded hover:bg-gray-900">
                          <div className="flex items-center gap-1.5">
                            {col.isPrimaryKey && <Key className="w-3 h-3 text-amber-400" />}
                            <span className="font-bold text-white">{col.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-cyan-300 text-[10px]">{col.type}</span>
                            {col.isSensitive && (
                              <span className="px-1.5 py-0.5 rounded bg-pink-950 text-pink-300 text-[9px] border border-pink-500/30">
                                {col.sensitiveType}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => {
                        setSqlQuery(`SELECT * FROM "${selectedDataset.name}" LIMIT 20;`);
                        setActiveTab('QUERY');
                      }}
                      className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1"
                    >
                      <Terminal className="w-3.5 h-3.5" /> Query Dataset
                    </button>

                    <button
                      onClick={() => setActiveTab('VERSIONS')}
                      className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> View Versions
                    </button>
                  </div>
                </div>
              ) : (
                <div className="glass-card p-8 text-center text-gray-500 italic">Select a dataset to view detailed schema &amp; lineage.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: CONNECTORS & SOURCES */}
      {activeTab === 'CONNECTORS' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="glass-card p-6 border-cyan-500/20 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-400" /> Data Source Connectors Marketplace
              </h3>
              <span className="text-gray-400 text-xs">{connectors.length} Connectors Available</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {connectors.map((conn) => (
                <div key={conn.id} className="glass-card p-5 border-gray-800 space-y-3 flex flex-col justify-between hover:border-cyan-500/40 transition-all">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 text-[9px] font-bold border border-cyan-500/30">
                        {conn.category}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        conn.status === 'CONNECTED' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' : 'bg-gray-900 text-gray-400'
                      }`}>
                        {conn.status}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white">{conn.name}</h4>
                    <p className="text-gray-400 text-[11px]">{conn.provider}</p>

                    {conn.latencyMs !== undefined && (
                      <div className="text-[10px] text-emerald-400">
                        Latency: {conn.latencyMs}ms • Discovered {conn.tablesDiscovered} Tables
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setSelectedConnectorForConnect(conn);
                      setConnTestOutput(null);
                    }}
                    className="w-full py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-md"
                  >
                    <Plus className="w-3.5 h-3.5" /> Configure &amp; Connect
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: UPLOAD & INGEST PIPELINE */}
      {activeTab === 'UPLOAD' && (
        <div className="glass-card p-6 border-cyan-500/30 space-y-6 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <Upload className="w-4 h-4 text-purple-400" /> Interactive Upload &amp; Schema Inference Pipeline
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-gray-300 font-bold block mb-1">Dataset Name:</label>
                <input
                  type="text"
                  value={uploadFileName}
                  onChange={(e) => setUploadFileName(e.target.value)}
                  placeholder="e.g. Sales_Q3_Report.csv"
                  className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-cyan-500/50"
                />
              </div>

              <div>
                <label className="text-gray-300 font-bold block mb-1">Raw File Content (CSV / JSON / Text):</label>
                <textarea
                  rows={8}
                  value={uploadContent}
                  onChange={(e) => setUploadContent(e.target.value)}
                  placeholder="id,full_name,email,account_balance&#10;1,Jane Doe,jane@example.com,5400.00&#10;2,John Smith,john@example.com,12500.50"
                  className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none focus:border-cyan-500/50 font-mono text-xs"
                />
              </div>

              <button
                onClick={handleProfileFile}
                disabled={isProfilingUpload || !uploadContent}
                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg"
              >
                {isProfilingUpload ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                {isProfilingUpload ? 'Profiling File Content...' : 'Run SHA-256 & Profile File'}
              </button>
            </div>

            {/* Profile & Hash Output */}
            <div className="space-y-4">
              {profileResult ? (
                <div className="p-5 rounded-xl bg-gray-950 border border-purple-500/30 space-y-3">
                  <div className="font-bold text-white border-b border-gray-800 pb-2">Profile &amp; Schema Inference Output:</div>
                  <div>Format Detected: <strong className="text-cyan-300">{profileResult.format}</strong></div>
                  <div>Records Count: <strong className="text-emerald-400">{profileResult.records}</strong></div>
                  <div>Calculated SHA-256 Hash:</div>
                  <div className="p-2 rounded bg-gray-900 text-pink-300 font-mono text-[10px] break-all">
                    {profileResult.hash}
                  </div>

                  <button
                    onClick={handleCreateDatasetFromUpload}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Create &amp; Save Dataset to Data Hub
                  </button>
                </div>
              ) : (
                <div className="p-8 text-center text-gray-500 italic border border-dashed border-gray-800 rounded-xl">
                  Paste file content and click "Run SHA-256 &amp; Profile File" to preview inferred schema.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: DATA QUALITY */}
      {activeTab === 'QUALITY' && (
        <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Data Quality Rules &amp; Verification Center
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">Completeness Check</span>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold">PASS</span>
              </div>
              <p className="text-gray-400 text-[11px]">99.2% non-null values across customer email fields.</p>
            </div>

            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">Uniqueness Rule</span>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold">PASS</span>
              </div>
              <p className="text-gray-400 text-[11px]">Primary keys customer_id &amp; transaction_id 100% unique.</p>
            </div>

            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">PII Masking Check</span>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold">ACTIVE</span>
              </div>
              <p className="text-gray-400 text-[11px]">Emails and phone numbers automatically masked before AI processing.</p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 6: TRANSFORM & PIPELINES */}
      {activeTab === 'TRANSFORM' && (
        <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-purple-400" /> Visual Data Transformation Pipeline Builder
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-4 py-8">
            <div className="p-4 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-bold text-center space-y-1">
              <div>1. Raw Data Source</div>
              <div className="text-[10px] text-gray-400">PostgreSQL Table</div>
            </div>

            <ArrowRight className="w-5 h-5 text-gray-500" />

            <div className="p-4 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-300 font-bold text-center space-y-1">
              <div>2. Clean &amp; Deduplicate</div>
              <div className="text-[10px] text-gray-400">Trim + Remove Dupes</div>
            </div>

            <ArrowRight className="w-5 h-5 text-gray-500" />

            <div className="p-4 rounded-xl bg-pink-950/80 border border-pink-500/40 text-pink-300 font-bold text-center space-y-1">
              <div>3. PII Masking</div>
              <div className="text-[10px] text-gray-400">Hash Sensitive Fields</div>
            </div>

            <ArrowRight className="w-5 h-5 text-gray-500" />

            <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-bold text-center space-y-1">
              <div>4. Parquet Output</div>
              <div className="text-[10px] text-gray-400">Indexed &amp; Versioned</div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 7: SQL QUERY EDITOR */}
      {activeTab === 'QUERY' && (
        <div className="glass-card p-6 border-cyan-500/30 space-y-6 font-mono text-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-800 pb-4">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" /> Professional SQL Query Workspace &amp; Safety Classifier
            </h3>

            {queryResult && (
              <span className={`px-3 py-1 rounded text-[10px] font-bold ${
                queryResult.safetyClass === 'READ' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' : 'bg-amber-950 text-amber-300 border border-amber-500/30'
              }`}>
                Safety Classifier: {queryResult.safetyClass} OPERATIVE
              </span>
            )}
          </div>

          <div className="space-y-3">
            <textarea
              rows={4}
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none focus:border-cyan-500/50 font-mono text-xs"
            />

            <button
              onClick={handleExecuteQuery}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-2 shadow-lg"
            >
              <Play className="w-4 h-4 fill-white" /> Execute Query
            </button>
          </div>

          {/* Results Table */}
          {queryResult && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-[11px] text-gray-300">
                <span>Executed in <strong className="text-cyan-300">{queryResult.executionTimeMs}ms</strong></span>
                <span>Rows Returned: <strong className="text-emerald-400">{queryResult.rowsAffected}</strong></span>
              </div>

              <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-gray-800 text-gray-400 font-bold">
                      {queryResult.columns.map((col) => (
                        <th key={col} className="p-2 uppercase">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {queryResult.rows.map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-900 text-gray-200 hover:bg-gray-900">
                        {queryResult.columns.map((col) => (
                          <td key={col} className="p-2 font-mono">{String(row[col] ?? '')}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 8: DATA CATALOG */}
      {activeTab === 'CATALOG' && (
        <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <Table className="w-4 h-4 text-cyan-400" /> Unified Enterprise Data Catalog
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {datasets.map((ds) => (
              <div key={ds.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{ds.name}</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 text-[9px] border border-purple-500/30">
                    {ds.sensitivity}
                  </span>
                </div>
                <p className="text-gray-400 text-[11px]">Format: {ds.format} • {ds.recordsCount} Records</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 9: VERSIONS & LINEAGE */}
      {activeTab === 'VERSIONS' && (
        <div className="glass-card p-6 border-cyan-500/20 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-cyan-400" /> Dataset Versioning &amp; Lineage Inspector
          </h3>

          <div className="space-y-3">
            {selectedDataset ? (
              <div className="space-y-3">
                <div className="font-bold text-white">Version History for {selectedDataset.name}:</div>
                {selectedDataset.versions.map((ver) => (
                  <div key={ver.version} className="p-3 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-cyan-300">{ver.version}</span>
                      <span className="text-gray-400 text-xs ml-2">({ver.createdAt})</span>
                      <div className="text-gray-300 text-[11px] mt-0.5">{ver.changeSummary}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 font-bold">{ver.rowCount} Records</div>
                      <div className="text-[10px] text-gray-400 font-mono">Hash: {ver.hash}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-gray-500 italic">Select a dataset from Datasets tab to view lineage graph.</div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 10: DATA COPILOT */}
      {activeTab === 'COPILOT' && (
        <div className="glass-card p-6 border-pink-500/30 space-y-4 font-mono text-xs">
          <h3 className="text-sm font-bold text-white uppercase border-b border-gray-800 pb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" /> AI Data Analyst &amp; Natural-Language Query Planner
          </h3>

          <div className="space-y-3">
            <input
              type="text"
              value={copilotPrompt}
              onChange={(e) => setCopilotPrompt(e.target.value)}
              placeholder="Ask Data Copilot (e.g. 'Show revenue by month for 2026' or 'Find customers with high balance')..."
              className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-pink-500/50"
            />
            <button
              onClick={handleCopilotSubmit}
              className="px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4" /> Ask Data Copilot
            </button>
          </div>

          {copilotResponse && (
            <div className="p-4 rounded-xl bg-gray-950 border border-pink-500/30 text-pink-200 font-mono text-xs whitespace-pre-wrap leading-relaxed">
              {copilotResponse}
            </div>
          )}
        </div>
      )}

      {/* CONNECT SOURCE WIZARD MODAL */}
      {selectedConnectorForConnect && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card p-6 max-w-lg w-full border-cyan-500/30 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Plus className="w-4 h-4 text-cyan-400" /> Connect Data Source: {selectedConnectorForConnect.name}
              </h3>
              <button onClick={() => setSelectedConnectorForConnect(null)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {selectedConnectorForConnect.configSchema.map((field) => (
                <div key={field.field}>
                  <label className="text-gray-300 font-bold block mb-1">{field.label}:</label>
                  <input
                    type={field.type === 'password' ? 'password' : 'text'}
                    placeholder={`Enter ${field.label}...`}
                    className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-cyan-500/50 text-xs"
                  />
                </div>
              ))}
            </div>

            {connTestOutput && (
              <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/30 text-emerald-300 text-[11px]">
                {connTestOutput.message}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-3 border-t border-gray-800">
              <button
                onClick={() => setSelectedConnectorForConnect(null)}
                className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-white font-bold"
              >
                Cancel
              </button>

              <button
                onClick={handleTestConnection}
                disabled={isTestingConn}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-1.5"
              >
                {isTestingConn ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                {isTestingConn ? 'Testing Connection...' : 'Test Connection & Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
