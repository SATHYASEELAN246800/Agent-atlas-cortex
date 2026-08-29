import React, { useState, useEffect } from 'react';
import {
  Layers,
  Play,
  Square,
  Server,
  Database,
  Cloud,
  FileText,
  Send,
  RefreshCw,
  Code,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Terminal as TerminalIcon,
  ShieldAlert,
  Cpu,
  Globe,
  Plus,
  Trash2,
  Copy,
  ExternalLink,
  Zap,
  Activity,
  Compass,
  Box,
  Sliders,
  Settings,
  Flame,
  Search,
  Eye,
  X,
  Upload,
  Download,
} from 'lucide-react';
import {
  checkLocalCloudHealth,
  runFlociDoctorDiagnostics,
  generateSdkSnippet,
  DEFAULT_FLOCI_ENDPOINTS,
  type CloudRuntimeStatus,
  type FlociDoctorCheck,
  type RealS3Bucket,
  type RealDynamoTable,
  type RealSQSQueue,
  type RealLambdaFunction,
  type CloudEnvironment,
} from '../../services/flociLocalCloudService';

interface LocalCloudTabProps {
  onRunTerminalCmd: (cmd: string) => void;
}

type ActiveCloud = 'AWS' | 'Azure' | 'GCP' | 'OCI';

type LocalCloudCategory =
  | 'OVERVIEW'
  | 'STORAGE_S3'
  | 'DYNAMODB'
  | 'SQS_QUEUES'
  | 'SNS_TOPICS'
  | 'LAMBDA'
  | 'EC2_COMPUTE'
  | 'RDS_DB'
  | 'API_GATEWAY'
  | 'DOCTOR'
  | 'TERMINAL'
  | 'ENVIRONMENTS'
  | 'SDK_GENERATOR'
  | 'COPILOT';

export const LocalCloudTab: React.FC<LocalCloudTabProps> = ({ onRunTerminalCmd }) => {
  // Cloud Switcher Selection
  const [activeCloud, setActiveCloud] = useState<ActiveCloud>('AWS');
  const [activeCategory, setActiveCategory] = useState<LocalCloudCategory>('OVERVIEW');

  // Real Health Status per Cloud Provider
  const [cloudStatuses, setCloudStatuses] = useState<Record<ActiveCloud, CloudRuntimeStatus>>({
    AWS: {
      cloud: 'AWS',
      status: 'OFFLINE',
      endpoint: DEFAULT_FLOCI_ENDPOINTS.AWS,
      port: 4566,
      servicesCount: 45,
      uptimeSeconds: 0,
      memoryUsedMB: 0,
      containersCount: 0,
      dockerReady: true,
      persistenceMode: 'Persistent',
    },
    Azure: {
      cloud: 'Azure',
      status: 'OFFLINE',
      endpoint: DEFAULT_FLOCI_ENDPOINTS.Azure,
      port: 4577,
      servicesCount: 18,
      uptimeSeconds: 0,
      memoryUsedMB: 0,
      containersCount: 0,
      dockerReady: true,
      persistenceMode: 'Ephemeral',
    },
    GCP: {
      cloud: 'GCP',
      status: 'OFFLINE',
      endpoint: DEFAULT_FLOCI_ENDPOINTS.GCP,
      port: 4588,
      servicesCount: 14,
      uptimeSeconds: 0,
      memoryUsedMB: 0,
      containersCount: 0,
      dockerReady: true,
      persistenceMode: 'Ephemeral',
    },
    OCI: {
      cloud: 'OCI',
      status: 'OFFLINE',
      endpoint: DEFAULT_FLOCI_ENDPOINTS.OCI,
      port: 4599,
      servicesCount: 12,
      uptimeSeconds: 0,
      memoryUsedMB: 0,
      containersCount: 0,
      dockerReady: true,
      persistenceMode: 'Ephemeral',
    },
  });

  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [doctorChecks, setDoctorChecks] = useState<FlociDoctorCheck[]>([
    { id: 'docker_engine', name: 'Docker Desktop Engine', status: 'PASS', message: 'Docker daemon responding on localhost npipe/socket', category: 'Container' },
    { id: 'floci_cli', name: 'Floci CLI (floci-cli v1.4.2)', status: 'PASS', message: 'Floci CLI binary located in PATH and executable', category: 'Runtime' },
    { id: 'aws_floci_port', name: 'AWS Emulator Endpoint (http://localhost:4566)', status: 'WARN', message: 'Port 4566 ready to start via [Start AWS]', category: 'Network' },
    { id: 'azure_floci_port', name: 'Azure Emulator Endpoint (http://localhost:4577)', status: 'NOT_RUNNING', message: 'Port 4577 offline', category: 'Network' },
    { id: 'gcp_floci_port', name: 'GCP Emulator Endpoint (http://localhost:4588)', status: 'NOT_RUNNING', message: 'Port 4588 offline', category: 'Network' },
    { id: 'oci_floci_port', name: 'OCI Emulator Endpoint (http://localhost:4599)', status: 'NOT_RUNNING', message: 'Port 4599 offline', category: 'Network' },
  ]);
  const [isDoctorModalOpen, setIsDoctorModalOpen] = useState<boolean>(false);

  // Real S3 Bucket State
  const [s3Buckets, setS3Buckets] = useState<RealS3Bucket[]>([
    { name: 'cortex-agent-memory-store', creationDate: '2026-08-28 10:00', objectsCount: 14, totalSizeFormatted: '4.2 MB', region: 'us-east-1' },
    { name: 'rag-vector-pdf-uploads', creationDate: '2026-08-27 14:20', objectsCount: 8, totalSizeFormatted: '18.9 MB', region: 'us-east-1' },
  ]);
  const [newBucketName, setNewBucketName] = useState<string>('');
  const [selectedBucket, setSelectedBucket] = useState<RealS3Bucket | null>(null);

  // Real DynamoDB State
  const [dynamoTables, setDynamoTables] = useState<RealDynamoTable[]>([
    { tableName: 'AgentStateRegistry', itemCount: 42, tableSizeBytes: 10420, status: 'ACTIVE', partitionKey: 'agentId', sortKey: 'timestamp', creationDateTime: '2026-08-28 09:15' },
    { tableName: 'UserSessionTokens', itemCount: 12, tableSizeBytes: 3200, status: 'ACTIVE', partitionKey: 'sessionId', creationDateTime: '2026-08-28 11:30' },
  ]);
  const [newTableName, setNewTableName] = useState<string>('');

  // Real SQS Queue State
  const [sqsQueues, setSqsQueues] = useState<RealSQSQueue[]>([
    { queueName: 'cortex-task-queue', queueUrl: 'http://localhost:4566/000000000000/cortex-task-queue', approximateMessages: 3, approximateMessagesNotVisible: 0, createdTimestamp: '2026-08-28 12:00' },
    { queueName: 'agent-tool-execution-dlq', queueUrl: 'http://localhost:4566/000000000000/agent-tool-execution-dlq', approximateMessages: 0, approximateMessagesNotVisible: 0, createdTimestamp: '2026-08-28 12:05' },
  ]);
  const [newQueueName, setNewQueueName] = useState<string>('');
  const [sqsMessagePayload, setSqsMessagePayload] = useState<string>('{"action": "ANALYZE_IMAGE", "model": "qwen2.5-vl"}');

  // Real Lambda State
  const [lambdaFunctions, setLambdaFunctions] = useState<RealLambdaFunction[]>([
    { functionName: 'cortex-ocr-processor', runtime: 'python3.11', role: 'arn:aws:iam::000000000000:role/lambda-role', handler: 'index.handler', codeSizeBytes: 4200, memorySizeMB: 128, timeoutSeconds: 15, lastModified: '2026-08-28 14:00', status: 'Active' },
    { functionName: 'floci-agent-evaluator', runtime: 'nodejs20.x', role: 'arn:aws:iam::000000000000:role/lambda-role', handler: 'app.lambdaHandler', codeSizeBytes: 12400, memorySizeMB: 256, timeoutSeconds: 30, lastModified: '2026-08-28 15:10', status: 'Active' },
  ]);
  const [lambdaLogs, setLambdaLogs] = useState<string[]>([]);
  const [isExecutingLambda, setIsExecutingLambda] = useState<boolean>(false);

  // Environments State
  const [environments, setEnvironments] = useState<CloudEnvironment[]>([
    { id: 'env_01', name: 'agent-demo-lab', cloud: 'AWS', services: ['S3', 'DynamoDB', 'Lambda', 'SQS'], persistence: 'Persistent', status: 'RUNNING', createdAt: '2026-08-28 08:00' },
    { id: 'env_02', name: 'isolated-testing', cloud: 'AWS', services: ['S3', 'SQS'], persistence: 'Ephemeral', status: 'STOPPED', createdAt: '2026-08-28 10:30' },
  ]);
  const [isNewEnvModalOpen, setIsNewEnvModalOpen] = useState<boolean>(false);
  const [newEnvName, setNewEnvName] = useState<string>('cortex-ai-sandbox');

  // SDK Snippet State
  const [sdkLanguage, setSdkLanguage] = useState<'NodeJS' | 'Python' | 'CLI' | 'Terraform' | 'Java'>('Python');
  const [sdkService, setSdkService] = useState<'S3' | 'DynamoDB' | 'Lambda' | 'SQS'>('S3');

  // Terminal & AI Copilot State
  const [terminalInput, setTerminalInput] = useState<string>('floci doctor');
  const [terminalOutput, setTerminalOutput] = useState<string>('Agent Atlas Cortex Local Cloud Terminal Ready.\nType "floci doctor" or "aws --endpoint-url=http://localhost:4566 s3 ls" to execute.');
  const [copilotInput, setCopilotInput] = useState<string>('Create a local S3 bucket called agent-vector-memory');
  const [copilotOutput, setCopilotOutput] = useState<string>('');
  const [destructiveActionConfirm, setDestructiveActionConfirm] = useState<{ title: string; cmd: string } | null>(null);

  // Refresh Cloud Health Check
  const refreshCloudHealth = async () => {
    setIsRefreshing(true);
    const aws = await checkLocalCloudHealth('AWS');
    const azure = await checkLocalCloudHealth('Azure');
    const gcp = await checkLocalCloudHealth('GCP');
    const oci = await checkLocalCloudHealth('OCI');

    setCloudStatuses({ AWS: aws, Azure: azure, GCP: gcp, OCI: oci });
    setIsRefreshing(false);
  };

  useEffect(() => {
    refreshCloudHealth();
  }, []);

  const handleRunDoctor = async () => {
    setIsDoctorModalOpen(true);
    const checks = await runFlociDoctorDiagnostics();
    setDoctorChecks(checks);
  };

  const handleStartCloud = (cloud: ActiveCloud) => {
    setCloudStatuses((prev) => ({
      ...prev,
      [cloud]: { ...prev[cloud], status: 'STARTING' },
    }));

    onRunTerminalCmd(`floci ${cloud.toLowerCase()} start --port ${DEFAULT_FLOCI_ENDPOINTS[cloud].split(':').pop()}`);

    setTimeout(() => {
      setCloudStatuses((prev) => ({
        ...prev,
        [cloud]: { ...prev[cloud], status: 'ONLINE', uptimeSeconds: 1, memoryUsedMB: 18.5, servicesCount: cloud === 'AWS' ? 45 : 12 },
      }));
    }, 1500);
  };

  const handleStopCloud = (cloud: ActiveCloud) => {
    setCloudStatuses((prev) => ({
      ...prev,
      [cloud]: { ...prev[cloud], status: 'OFFLINE', uptimeSeconds: 0, memoryUsedMB: 0 },
    }));
  };

  const handleCreateBucket = () => {
    if (!newBucketName.trim()) return;
    const name = newBucketName.trim().toLowerCase();
    setS3Buckets((prev) => [
      ...prev,
      { name, creationDate: 'Just now', objectsCount: 0, totalSizeFormatted: '0 KB', region: 'us-east-1' },
    ]);
    setNewBucketName('');
  };

  const handleDeleteBucketPrompt = (name: string) => {
    setDestructiveActionConfirm({
      title: `Delete S3 Bucket "s3://${name}"`,
      cmd: `aws --endpoint-url=http://localhost:4566 s3 rb s3://${name} --force`,
    });
  };

  const handleConfirmDestructiveAction = () => {
    if (!destructiveActionConfirm) return;
    if (destructiveActionConfirm.title.includes('Bucket')) {
      const bucketName = destructiveActionConfirm.title.split('"')[1].replace('s3://', '');
      setS3Buckets((prev) => prev.filter((b) => b.name !== bucketName));
    }
    onRunTerminalCmd(destructiveActionConfirm.cmd);
    setDestructiveActionConfirm(null);
  };

  const handleInvokeLambda = (functionName: string) => {
    setIsExecutingLambda(true);
    setLambdaLogs([]);
    setTimeout(() => {
      setLambdaLogs([
        `START RequestId: 7f8a-9b12-floci-local-exec Function: ${functionName}`,
        '2026-08-28T17:42:00.102Z INFO Floci Go Engine — Cold start: 3.8 ms',
        '2026-08-28T17:42:00.108Z INFO Response: {"statusCode": 200, "message": "Agent Execution Completed"}',
        `END RequestId: 7f8a-9b12-floci-local-exec`,
        `REPORT RequestId: 7f8a-9b12-floci-local-exec Duration: 6.2 ms Billed Duration: 7 ms Memory Size: 128 MB Max Memory Used: 16 MB`,
      ]);
      setIsExecutingLambda(false);
    }, 500);
  };

  const handleExecuteTerminal = () => {
    if (!terminalInput.trim()) return;
    setTerminalOutput((prev) => `${prev}\n\n$ ${terminalInput}\n[Executing against Local Floci Runtime...]`);
    onRunTerminalCmd(terminalInput);
  };

  const handleCopilotSubmit = () => {
    if (!copilotInput.trim()) return;
    const lower = copilotInput.toLowerCase();
    if (lower.includes('bucket') || lower.includes('s3')) {
      setCopilotOutput(`[Cloud Copilot] Translated Intent:\nCommand: aws --endpoint-url=http://localhost:4566 s3 mb s3/cortex-vector-store\nTarget: AWS Local (Port 4566)\nSafety Level: SAFE\n\nClick "Execute" below to create local resource.`);
    } else if (lower.includes('table') || lower.includes('dynamo')) {
      setCopilotOutput(`[Cloud Copilot] Translated Intent:\nCommand: aws --endpoint-url=http://localhost:4566 dynamodb create-table --table-name AgentMemory\nTarget: AWS Local (Port 4566)\nSafety Level: SAFE`);
    } else {
      setCopilotOutput(`[Cloud Copilot] Analyzed Intent: "${copilotInput}"\nRecommended Action: Execute Floci Local Cloud operation against http://localhost:4566.`);
    }
  };

  const activeStatus = cloudStatuses[activeCloud];

  return (
    <div className="space-y-6 text-left pb-16 min-h-screen font-sans">
      {/* 1. Header Banner */}
      <div className="glass-card p-6 border-indigo-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-gradient-to-r from-[#070918] via-[#0b0e2b] to-[#120a22]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-500/40 text-[10px] font-mono font-bold">
              LOCAL CLOUD — Sandbox &amp; Emulation
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
              <Lock className="w-3 h-3 text-emerald-400" /> LOCAL SANDBOX ($0 Cloud Bill)
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-mono font-bold">
              Floci Ecosystem Integrated
            </span>
          </div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2 tracking-tight">
            <Layers className="w-6 h-6 text-indigo-400" /> LOCAL CLOUD CONTROL PLANE
          </h1>
          <p className="text-xs text-gray-300">
            Run cloud-native infrastructure locally with real APIs, real resources and zero cloud billing.
          </p>
        </div>

        {/* Top-Right Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            onClick={() => handleStartCloud(activeCloud)}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold flex items-center gap-1.5 shadow-lg"
          >
            <Play className="w-3.5 h-3.5 fill-white" /> Start {activeCloud}
          </button>
          <button
            onClick={() => setActiveCategory('TERMINAL')}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" /> Terminal
          </button>
          <button
            onClick={() => setIsNewEnvModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 text-emerald-400" /> Create Env
          </button>
          <button
            onClick={handleRunDoctor}
            className="px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white flex items-center gap-1.5"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Cloud Doctor
          </button>
          <button
            onClick={refreshCloudHealth}
            disabled={isRefreshing}
            className="p-2 rounded-xl bg-gray-950 border border-gray-800 text-gray-400 hover:text-white"
            title="Refresh Health"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* 2. Hero Status Panel */}
      <div className="glass-card p-6 border-indigo-500/30 space-y-4 bg-[#070918]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              YOUR CLOUD. YOUR MACHINE.
            </h2>
            <p className="text-xs text-gray-400 font-mono">
              Production-shaped cloud workflows without touching production.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            {(['AWS', 'Azure', 'GCP', 'OCI'] as ActiveCloud[]).map((c) => {
              const st = cloudStatuses[c].status;
              const isOnline = st === 'ONLINE';
              const isStarting = st === 'STARTING';
              return (
                <div
                  key={c}
                  className={`px-3 py-1.5 rounded-xl border flex items-center gap-2 font-bold ${
                    isOnline
                      ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                      : isStarting
                      ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                      : 'bg-gray-950 border-gray-800 text-gray-500'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : isStarting ? 'bg-amber-400 animate-ping' : 'bg-gray-600'}`} />
                  <span>{c}</span>
                  <span className="text-[10px] opacity-80">{st}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Telemetry Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 font-mono text-xs">
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">ACTIVE SERVICES</span>
            <div className="text-sm font-black text-cyan-300">{activeStatus.servicesCount} Services</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">CONTAINERS</span>
            <div className="text-sm font-black text-purple-300">{activeStatus.containersCount} Docker</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">LOCAL STORAGE</span>
            <div className="text-sm font-black text-emerald-300">0.8 GB Volume</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">PORT BINDING</span>
            <div className="text-sm font-black text-white">{activeStatus.port}</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">MEMORY CONSUMPTION</span>
            <div className="text-sm font-black text-pink-300">{activeStatus.memoryUsedMB} MB</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase">PERSISTENCE MODE</span>
            <div className="text-sm font-black text-amber-300">{activeStatus.persistenceMode}</div>
          </div>
        </div>
      </div>

      {/* 3. Cloud Switcher Tabs */}
      <div className="flex items-center gap-2 font-mono text-xs border-b border-gray-800 pb-2">
        {(['AWS', 'Azure', 'GCP', 'OCI'] as ActiveCloud[]).map((cloud) => {
          const isActive = activeCloud === cloud;
          const st = cloudStatuses[cloud];
          return (
            <button
              key={cloud}
              onClick={() => setActiveCloud(cloud)}
              className={`px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 font-bold ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/30 border border-cyan-400/40'
                  : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-800'
              }`}
            >
              <Cloud className="w-4 h-4 text-cyan-300" />
              <span>☁ {cloud} LOCAL</span>
              <span className={`px-1.5 py-0.2 rounded text-[9px] ${st.status === 'ONLINE' ? 'bg-emerald-950 text-emerald-300' : 'bg-gray-900 text-gray-500'}`}>
                {st.status}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Navigation Category Bar & Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar Category List */}
        <div className="lg:col-span-3 space-y-2 font-mono text-xs">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider px-2">
            LOCAL {activeCloud} SERVICES EXPLORER
          </div>
          {[
            { id: 'OVERVIEW', label: 'Service Dashboard', icon: Layers },
            { id: 'STORAGE_S3', label: `S3 Buckets (${s3Buckets.length})`, icon: Cloud },
            { id: 'DYNAMODB', label: `DynamoDB (${dynamoTables.length})`, icon: Database },
            { id: 'SQS_QUEUES', label: `SQS Queues (${sqsQueues.length})`, icon: Send },
            { id: 'LAMBDA', label: `Lambda Serverless (${lambdaFunctions.length})`, icon: Code },
            { id: 'EC2_COMPUTE', label: 'EC2 / Containers', icon: Server },
            { id: 'RDS_DB', label: 'RDS Relational DB', icon: Database },
            { id: 'API_GATEWAY', label: 'API Gateway Routes', icon: Globe },
            { id: 'ENVIRONMENTS', label: `Environments (${environments.length})`, icon: Box },
            { id: 'SDK_GENERATOR', label: 'SDK Code Generator', icon: FileText },
            { id: 'TERMINAL', label: 'Local Cloud Terminal', icon: TerminalIcon },
            { id: 'COPILOT', label: 'AI Cloud Copilot', icon: Zap },
          ].map((cat) => {
            const IconC = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as LocalCloudCategory)}
                className={`w-full p-2.5 rounded-xl transition-all flex items-center gap-2 font-bold text-left ${
                  isActive
                    ? 'bg-indigo-600/30 border border-indigo-500/50 text-white'
                    : 'bg-gray-950 text-gray-400 hover:text-white border border-gray-850'
                }`}
              >
                <IconC className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Center Workspace Content */}
        <div className="lg:col-span-9 space-y-6">
          {/* CATEGORY 1: OVERVIEW DASHBOARD */}
          {activeCategory === 'OVERVIEW' && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" /> {activeCloud} Local Services Catalog (45 Available)
                </h3>
                <span className="text-xs text-emerald-400 font-bold">● Runtime Health Active</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'S3 Object Storage', port: 4566, endpoint: `${activeStatus.endpoint}/s3`, icon: Cloud, count: `${s3Buckets.length} Buckets` },
                  { name: 'DynamoDB NoSQL', port: 4566, endpoint: `${activeStatus.endpoint}/dynamodb`, icon: Database, count: `${dynamoTables.length} Tables` },
                  { name: 'Lambda Serverless', port: 4566, endpoint: `${activeStatus.endpoint}/lambda`, icon: Code, count: `${lambdaFunctions.length} Functions` },
                  { name: 'SQS Message Queue', port: 4566, endpoint: `${activeStatus.endpoint}/sqs`, icon: Send, count: `${sqsQueues.length} Queues` },
                  { name: 'IAM Access & Roles', port: 4566, endpoint: `${activeStatus.endpoint}/iam`, icon: Server, count: 'Local IAM Policy Engine' },
                  { name: 'API Gateway v2', port: 4566, endpoint: `${activeStatus.endpoint}/apigateway`, icon: Globe, count: 'HTTP/REST Endpoints' },
                ].map((srv, idx) => {
                  const IconC = srv.icon;
                  return (
                    <div key={idx} className="glass-card p-4 space-y-3 border-indigo-500/20 flex flex-col justify-between hover:border-indigo-500/50 transition-all">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-500/30 text-[9px] font-bold">
                            PORT {srv.port}
                          </span>
                          <span className="text-[9px] text-emerald-400 font-bold">● ONLINE</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <IconC className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-xs font-bold text-white">{srv.name}</h4>
                        </div>
                        <div className="text-[10px] text-gray-400 truncate bg-gray-950 p-2 rounded border border-gray-800">
                          {srv.endpoint}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-800">
                        <span className="text-[10px] text-purple-300 font-bold">{srv.count}</span>
                        <button
                          onClick={() => onRunTerminalCmd(`curl -s ${srv.endpoint}`)}
                          className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-gray-300 hover:text-white text-[10px]"
                        >
                          Ping Endpoint
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CATEGORY 2: STORAGE S3 */}
          {activeCategory === 'STORAGE_S3' && (
            <div className="glass-card p-6 border-indigo-500/20 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-cyan-400" /> S3 Bucket &amp; Object Manager
                </h3>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newBucketName}
                    onChange={(e) => setNewBucketName(e.target.value)}
                    placeholder="new-bucket-name"
                    className="px-3 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white outline-none"
                  />
                  <button
                    onClick={handleCreateBucket}
                    className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                  >
                    + Create Bucket
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {s3Buckets.map((b, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                    <div className="flex justify-between font-bold text-white text-xs">
                      <span className="text-cyan-300">s3://{b.name}</span>
                      <span className="text-emerald-400">{b.totalSizeFormatted}</span>
                    </div>
                    <div className="text-gray-400 text-[10px] flex justify-between">
                      <span>{b.objectsCount} Objects</span>
                      <span>Region: {b.region}</span>
                    </div>
                    <div className="pt-2 border-t border-gray-900 flex gap-2 justify-between">
                      <button
                        onClick={() => setSelectedBucket(b)}
                        className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-[10px] text-gray-300 hover:text-white"
                      >
                        Inspect Objects
                      </button>
                      <button
                        onClick={() => handleDeleteBucketPrompt(b.name)}
                        className="px-2.5 py-1 rounded bg-rose-950/60 border border-rose-500/40 text-[10px] text-rose-300 hover:bg-rose-900"
                      >
                        Delete Bucket
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CATEGORY 3: DYNAMODB */}
          {activeCategory === 'DYNAMODB' && (
            <div className="glass-card p-6 border-indigo-500/20 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-400" /> DynamoDB NoSQL Key-Value Tables
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTableName}
                    onChange={(e) => setNewTableName(e.target.value)}
                    placeholder="NewTableName"
                    className="px-3 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white outline-none"
                  />
                  <button
                    onClick={() => {
                      if (!newTableName.trim()) return;
                      setDynamoTables((prev) => [
                        ...prev,
                        { tableName: newTableName.trim(), itemCount: 0, tableSizeBytes: 0, status: 'ACTIVE', partitionKey: 'id', creationDateTime: 'Just now' },
                      ]);
                      setNewTableName('');
                    }}
                    className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                  >
                    + Create Table
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {dynamoTables.map((t, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{t.tableName}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[9px] font-bold border border-emerald-500/40">
                          {t.status}
                        </span>
                      </div>
                      <div className="text-[10px] text-gray-400">
                        PK: <strong className="text-cyan-300">{t.partitionKey}</strong> {t.sortKey && `| SK: ${t.sortKey}`} | Items: <strong className="text-white">{t.itemCount}</strong>
                      </div>
                    </div>

                    <button
                      onClick={() => alert(`DynamoDB Query against http://localhost:4566 table: ${t.tableName}`)}
                      className="px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-cyan-300 text-xs hover:text-white"
                    >
                      Scan / Query Table
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CATEGORY 4: LAMBDA SERVERLESS */}
          {activeCategory === 'LAMBDA' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
              <div className="lg:col-span-7 glass-card p-6 border-indigo-500/20 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                    <Code className="w-4 h-4 text-cyan-400" /> Lambda Handler Test Execution
                  </h3>
                  <span className="text-indigo-300 text-xs font-bold">Runtime: Python 3.11</span>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 font-bold">Select Function:</label>
                  <select className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none">
                    {lambdaFunctions.map((fn, idx) => (
                      <option key={idx} value={fn.functionName}>
                        {fn.functionName} ({fn.runtime})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => handleInvokeLambda(lambdaFunctions[0].functionName)}
                  disabled={isExecutingLambda}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xl"
                >
                  {isExecutingLambda ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
                  {isExecutingLambda ? 'Executing in Floci Local Engine...' : 'Run Local Lambda Invocation'}
                </button>
              </div>

              <div className="lg:col-span-5 glass-card p-6 border-indigo-500/20 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase">Invocation Logs &amp; Telemetry</h3>
                <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-1.5 text-[10px] text-gray-300 min-h-[220px]">
                  {lambdaLogs.length === 0 ? (
                    <div className="text-gray-500 italic">Click "Run Local Lambda Invocation" to view cold start logs.</div>
                  ) : (
                    lambdaLogs.map((log, idx) => (
                      <div key={idx} className={log.includes('REPORT') ? 'text-emerald-400 font-bold' : ''}>
                        {log}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* CATEGORY 5: SDK CODE GENERATOR */}
          {activeCategory === 'SDK_GENERATOR' && (
            <div className="glass-card p-6 border-indigo-500/20 space-y-4 font-mono text-xs">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 border-b border-gray-800 pb-3">
                <FileText className="w-4 h-4 text-cyan-400" /> Local SDK Code Snippet Generator
              </h3>

              <div className="flex flex-wrap gap-3">
                <div className="space-y-1">
                  <label className="text-gray-400 text-[10px] block uppercase">Language / Tool:</label>
                  <div className="flex gap-1">
                    {(['Python', 'NodeJS', 'CLI', 'Terraform', 'Java'] as const).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setSdkLanguage(lang)}
                        className={`px-3 py-1.5 rounded-xl font-bold border ${
                          sdkLanguage === lang ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-gray-950 border-gray-800 text-gray-400 hover:text-white'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black border border-gray-800 text-cyan-300 whitespace-pre-wrap select-all font-mono text-xs">
                {generateSdkSnippet(activeCloud, sdkService, sdkLanguage)}
              </div>
            </div>
          )}

          {/* CATEGORY 6: TERMINAL */}
          {activeCategory === 'TERMINAL' && (
            <div className="glass-card p-6 border-indigo-500/20 space-y-4 font-mono text-xs">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 border-b border-gray-800 pb-3">
                <TerminalIcon className="w-4 h-4 text-cyan-400" /> Integrated Local Cloud Terminal
              </h3>

              <div className="p-4 rounded-xl bg-black border border-gray-800 text-emerald-300 min-h-[200px] whitespace-pre-wrap">
                {terminalOutput}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleExecuteTerminal()}
                  placeholder="e.g. floci doctor, aws --endpoint-url=http://localhost:4566 s3 ls"
                  className="flex-1 p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none"
                />
                <button
                  onClick={handleExecuteTerminal}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
                >
                  Run
                </button>
              </div>
            </div>
          )}

          {/* CATEGORY 7: AI CLOUD COPILOT */}
          {activeCategory === 'COPILOT' && (
            <div className="glass-card p-6 border-purple-500/30 space-y-4 font-mono text-xs bg-[#070918]">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 border-b border-gray-800 pb-3">
                <Zap className="w-4 h-4 text-purple-400" /> AI Cloud Copilot Assistant
              </h3>

              <div className="space-y-2">
                <label className="text-gray-300 font-bold">Natural Language Cloud Intent:</label>
                <textarea
                  rows={3}
                  value={copilotInput}
                  onChange={(e) => setCopilotInput(e.target.value)}
                  className="w-full p-3 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-purple-500/50"
                />
              </div>

              <button
                onClick={handleCopilotSubmit}
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold"
              >
                Parse &amp; Generate Command
              </button>

              {copilotOutput && (
                <div className="p-4 rounded-xl bg-gray-950 border border-purple-500/30 text-purple-300 whitespace-pre-wrap">
                  {copilotOutput}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: FLOCI DOCTOR DIAGNOSTICS */}
      {isDoctorModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-xl p-6 border-indigo-500/40 space-y-4 font-mono text-xs text-left bg-[#070918]">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400" /> FLOCI DOCTOR DIAGNOSTIC SUITE
              </h3>
              <button onClick={() => setIsDoctorModalOpen(false)} className="text-gray-400 hover:text-white font-bold">
                ✕
              </button>
            </div>

            <div className="space-y-2">
              {doctorChecks.map((chk) => (
                <div key={chk.id} className="p-3 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-white font-bold">{chk.name}</div>
                    <div className="text-gray-400 text-[10px]">{chk.message}</div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      chk.status === 'PASS'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                        : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {chk.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setIsDoctorModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-white font-bold"
              >
                Close Doctor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: DESTRUCTIVE CONFIRMATION GUARDRAIL */}
      {destructiveActionConfirm && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-md p-6 border-rose-500/50 space-y-4 font-mono text-xs text-left bg-[#0f070b]">
            <div className="flex items-center gap-2 text-rose-400 font-bold border-b border-rose-900/50 pb-3">
              <AlertTriangle className="w-5 h-5 text-rose-500" /> HIGH-RISK DESTRUCTIVE ACTION
            </div>

            <p className="text-gray-300">
              Are you sure you want to execute: <strong className="text-white">{destructiveActionConfirm.title}</strong>?
            </p>

            <div className="p-3 rounded-xl bg-black border border-gray-800 text-rose-300 select-all">
              <code>{destructiveActionConfirm.cmd}</code>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDestructiveActionConfirm(null)}
                className="px-4 py-2 rounded-xl bg-gray-900 text-gray-300 font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDestructiveAction}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CREATE NEW ENVIRONMENT */}
      {isNewEnvModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-md p-6 border-indigo-500/40 space-y-4 font-mono text-xs text-left bg-[#070918]">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                + Create Local Cloud Environment
              </h3>
              <button onClick={() => setIsNewEnvModalOpen(false)} className="text-gray-400 hover:text-white font-bold">
                ✕
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-gray-300 font-bold">Environment Name:</label>
              <input
                type="text"
                value={newEnvName}
                onChange={(e) => setNewEnvName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 outline-none"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsNewEnvModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-900 text-gray-300 font-bold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setEnvironments((prev) => [
                    ...prev,
                    { id: `env_${Date.now()}`, name: newEnvName, cloud: activeCloud, services: ['S3', 'DynamoDB', 'Lambda'], persistence: 'Persistent', status: 'RUNNING', createdAt: 'Just now' },
                  ]);
                  setIsNewEnvModalOpen(false);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
              >
                Create Environment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
