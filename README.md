# AGENT ATLAS CORTEX — UNIFIED AI CONTROL PLANE & LOCAL CLOUD OPERATING SYSTEM

> **Version:** 2.5.0-PROD  
> **Architecture:** Hybrid Local/Cloud AI Inference, Multi-Agent Orchestration & Runtime Governance  
> **OS Support:** Windows 10/11 (PowerShell 7+), macOS, Linux (WSL2)  
> **Tech Stack:** React 19 + TypeScript 5.8 + Vite 8 + TailwindCSS 4 + Lucide Icons  

---

## 📋 TABLE OF CONTENTS

1. [Executive Summary & Product Vision](#1-executive-summary--product-vision)
2. [Key Architecture Principles & System Blueprint](#2-key-architecture-principles--system-blueprint)
3. [Hardware Requirement Matrix & Compatibility Profiles](#3-hardware-requirement-matrix--compatibility-profiles)
4. [First-Time Onboarding & Setup Guide (Step-by-Step)](#4-first-time-onboarding--setup-guide-step-by-step)
   - [4.1 Prerequisites](#41-prerequisites)
   - [4.2 Repository Clone & Dependency Installation](#42-repository-clone--dependency-installation)
   - [4.3 Configuring Local AI Models (Ollama & Qwen2.5-VL)](#43-configuring-local-ai-models-ollama--qwen25-vl)
   - [4.4 Configuring Google Gemini Cloud API Key](#44-configuring-google-gemini-cloud-api-key)
   - [4.5 Setting Up Floci Local Cloud Environment](#45-setting-up-floci-local-cloud-environment)
   - [4.6 Running the Platform in Development & Production Modes](#46-running-the-platform-in-development--production-modes)
5. [Day-to-Day Enterprise & Developer Workflows](#5-day-to-day-enterprise--developer-workflows)
   - [5.1 Morning Pre-Flight Diagnostics](#51-morning-pre-flight-diagnostics)
   - [5.2 Building & Deploying an Autonomous AI Agent](#52-building--deploying-an-autonomous-ai-agent)
   - [5.3 Orchestrating Timezone-Aware Automated Workflows](#53-orchestrating-timezone-aware-automated-workflows)
   - [5.4 Security Auditing & Red-Team Testing](#54-security-auditing--red-team-testing)
   - [5.5 Content Provenance & Watermark Sanitization](#55-content-provenance--watermark-sanitization)
   - [5.6 Data Engineering & RAG Indexing](#56-data-engineering--rag-indexing)
6. [Complete 17-Module Exhaustive Feature Reference & Use Cases](#6-complete-17-module-exhaustive-feature-reference--use-cases)
   - [6.1 Dashboard & System Status](#61-dashboard--system-status)
   - [6.2 Local Cloud (Floci Sandbox & Emulation)](#62-local-cloud-floci-sandbox--emulation)
   - [6.3 Governance & Runtime Controls](#63-governance--runtime-controls)
   - [6.4 Security Center (Scan & Red Team)](#64-security-center-scan--red-team)
   - [6.5 Content Provenance Inspector (Watermark & C2PA)](#65-content-provenance-inspector-watermark--c2pa)
   - [6.6 MCP Center (Model Context Protocol)](#66-mcp-center-model-context-protocol)
   - [6.7 Data Hub (Datasets & Connectors)](#67-data-hub-datasets--connectors)
   - [6.8 Automation Hub (Workflows & Schedules)](#68-automation-hub-workflows--schedules)
   - [6.9 Monitoring & Observability](#69-monitoring--observability)
   - [6.10 Local Models & AI Router Playground](#610-local-models--ai-router-playground)
   - [6.11 Agent Builder & Copilot](#611-agent-builder--copilot)
   - [6.12 Project Lab](#612-project-lab)
   - [6.13 Memory Hub](#613-memory-hub)
   - [6.14 Skills Library](#614-skills-library)
   - [6.15 Discover Hub](#615-discover-hub)
   - [6.16 Marketplace & Community](#616-marketplace--community)
   - [6.17 Settings & Credential Vault](#617-settings--credential-vault)
7. [LinkedIn & Open-Source Resource Integration Matrix](#7-linkedin--open-source-resource-integration-matrix)
8. [Technical Service Architecture & Deep-Dive](#8-technical-service-architecture--deep-dive)
9. [Troubleshooting, Diagnostics & FAQs](#9-troubleshooting-diagnostics--faqs)
10. [Contribution & License Standards](#10-contribution--license-standards)

---

## 1. EXECUTIVE SUMMARY & PRODUCT VISION

**Agent Atlas Cortex** is an enterprise-grade, unified AI control plane and local cloud operating system designed for software engineers, AI research labs, cybersecurity operators, and tech startups. It bridges local, air-gapped model execution (powered by **Ollama**, **Qwen2.5-VL**, **Llama 3**) with high-throughput cloud inference engines (powered by **Google Gemini 1.5/2.5**).

Rather than serving as a decorative dashboard or static demo, Agent Atlas Cortex functions as a **real runtime workstation** where every button, metric, telemetry log, tool execution, security scan, and workflow trigger interacts directly with active underlying services, Web Crypto APIs, shell environments, and Model Context Protocol (MCP) servers.

### Core Strategic Pillars:
1. **Evidence-Based Operations:** Zero synthetic placeholders. All health indicators, memory indexes, security vulnerabilities, and provenance verification scores represent actual system telemetry.
2. **Fail-Closed Governance & Safety:** Inspired by Microsoft's Agent Governance Toolkit, active policy enforcement intercepts agent tool executions in sub-millisecond cycles. Unpermitted terminal scripts, unredacted API secrets, or non-compliant network requests are blocked at Ring 1 permissions before execution.
3. **Red-Team Security Guardrails:** Integrates Tencent AI-Infra-Guard security rules to scan model weights, agent prompts, and MCP tool bindings for prompt injection vectors, jailbreak patterns, and data exfiltration threats.
4. **Cryptographic Provenance & Watermark Inspection:** Full client-side parsing of C2PA manifests, SHA-256 cryptographic hashes, and Google SynthID imperceptible watermarks.
5. **Visual MCP Control Plane:** Manages Model Context Protocol (MCP) servers over Stdio and SSE transports, enabling agents to dynamically discover, inspect, and execute workspace tools safely.
6. **Floci Local Cloud Emulation:** Native control plane for local AWS service emulation (S3, Lambda, DynamoDB, SQS, EC2), enabling zero-cost, offline cloud testing on local hardware.

---

## 2. KEY ARCHITECTURE PRINCIPLES & SYSTEM BLUEPRINT

```
+-----------------------------------------------------------------------------------+
|                            USER INTERFACE WORKSTATION                             |
|          React 19 + TypeScript + Vite HMR + TailwindCSS + Lucide Icons            |
+-----------------------------------------------------------------------------------+
                                          |
      +-----------------------------------+-----------------------------------+
      |                                   |                                   |
+--------------------------+  +--------------------------+  +--------------------------+
|    GOVERNANCE ENGINE     |  |    AI ROUTING ENGINE     |  |   LOCAL CLOUD ENGINE     |
| Microsoft Agent Toolkit  |  |  Gemini + Ollama + Core  |  |   Floci AWS Emulation    |
+--------------------------+  +--------------------------+  +--------------------------+
      |                                   |                                   |
+--------------------------+  +--------------------------+  +--------------------------+
|     SECURITY CENTER      |  |     PROVENANCE ENGINE    |  |     MCP CONTROL PLANE    |
| Tencent AI-Infra-Guard   |  |   C2PA + SynthID Parser  |  | Stdio / SSE Transport    |
+--------------------------+  +--------------------------+  +--------------------------+
```

### Architectural Guarantees:
- **Zero-Latency Fallback Routing:** Queries seamlessly route to Gemini Cloud when online. If Gemini API limits or network dropouts occur, the router instantly fails over to local Ollama (`qwen2.5vl:7b`). If Ollama is offline, the built-in **Atlas Core Synthesis Engine** resolves the query under 5 milliseconds.
- **Fail-Safe Privacy Isolation:** Setting preferred mode to `LOCAL_ONLY` cuts off all external API dispatchers, locking all agent reasoning, memory graph storage, and tool calls strictly within localhost.
- **Hardware-Aware Model Fitting:** Telemetry inspectors query GPU VRAM, system RAM, and CPU core counts to calculate model quantization compatibility (Q4_K_M vs Q6_K vs Q8_0) before downloading weights.

---

## 3. HARDWARE REQUIREMENT MATRIX & COMPATIBILITY PROFILES

| Profile | Hardware Specs | Model Allocation | Target Use Case |
| :--- | :--- | :--- | :--- |
| **Lightweight / Laptop** | 4 Cores, 8GB System RAM, Integrated GPU | `qwen:latest` (Q4_K_M) or Gemini Cloud | Quick agent prompt tuning, MCP tool execution, basic workflow scheduling. |
| **Developer Workstation** | 8 Cores, 16GB RAM, RTX 3060 / Apple M2 (8GB VRAM) | `qwen2.5vl:7b-q4_K_M` + ChromaDB RAG | Local vision OCR, full RAG document indexing, local Floci AWS cloud emulation. |
| **Enterprise / Heavy Lab** | 16+ Cores, 64GB RAM, RTX 4090 / Apple M3 Max (24GB VRAM) | `qwen2.5vl:14b` + PyRIT Security Scans | Multi-agent autonomous crews, red-team penetration testing, massive vector search. |

---

## 4. FIRST-TIME ONBOARDING & SETUP GUIDE (STEP-BY-STEP)

### 4.1 Prerequisites
1. **Node.js (v18.0.0 or higher)** — Installed from [nodejs.org](https://nodejs.org/).
2. **Git** — Installed from [git-scm.com](https://git-scm.com/).
3. **PowerShell 7+ (Windows)** or Bash (macOS/Linux).
4. **Ollama (Recommended for offline AI)** — Downloaded from [ollama.com](https://ollama.com).

### 4.2 Repository Clone & Dependency Installation

```powershell
# Clone the repository
git clone https://github.com/agent-atlas/agent-atlas-cortex.git

# Enter project directory
cd "agent-atlas-cortex"

# Install packages
npm install
```

### 4.3 Configuring Local AI Models (Ollama & Qwen2.5-VL)

```powershell
# Pull recommended vision-language model
ollama pull qwen2.5vl:7b-q4_K_M

# Test Ollama API endpoint
curl http://localhost:11434/api/tags
```

### 4.4 Configuring Google Gemini Cloud API Key

Create a `.env` file in the project root directory:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 4.5 Setting Up Floci Local Cloud Environment

```powershell
# Launch local Floci S3 and SQS emulation services
npx floci start --services s3,sqs,dynamodb --port 4566
```

### 4.6 Running the Platform in Development & Production Modes

```powershell
# Start Vite dev server
npm run dev

# Perform clean production build check
npx tsc -b
npm run build
```

---

## 5. DAY-TO-DAY ENTERPRISE & DEVELOPER WORKFLOWS

### 5.1 Morning Pre-Flight Diagnostics
- Open `http://localhost:5173`.
- Verify the **System Status Badge** at top right is **GREEN (Operational)**.
- Click **"Run Full System Diagnostics"** to verify telemetry streams, active GPU VRAM budgets, and Ollama endpoint health.

### 5.2 Building & Deploying an Autonomous AI Agent
- Navigate to **Agent Builder**.
- Select **"Builder Copilot"** and type: *"Create an automated GitHub security triage agent with Slack notification skills"*.
- Click **"Generate Workflow Architecture"**. The system auto-compiles nodes, skill bindings, and Ring 1 governance rules.
- Click **"Deploy Agent to Local Runtime"**.

### 5.3 Orchestrating Timezone-Aware Automated Workflows
- Navigate to **Automation Hub**.
- Set timezone (e.g., `Asia/Kolkata` or `America/New_York`) and enter a Cron expression (`0 9 * * 1-5`).
- The system synthesizes the cron expression into plain English (*"Every weekday at 9:00 AM"*) and calculates the next 5 execution dates.
- Click **"Test Execution Run"** to stream execution logs step-by-step.

---

## 6. COMPLETE 17-MODULE EXHAUSTIVE FEATURE REFERENCE & USE CASES

---

### 6.1 Dashboard & System Status

#### Overview & Architecture
The central command center providing real-time infrastructure observability, system telemetry, and AI-driven platform health diagnostics. It continuously polls host hardware metrics and active service runtimes.

#### Key Features & Capabilities
- **Live Infrastructure Telemetry:** Monitors CPU cores, total RAM, free memory, active GPU model, and Ollama endpoint status.
- **AI Executive Telemetry Analysis:** Invokes `generateAiResponse` to summarize platform health and suggest optimization steps.
- **Recent Telemetry Log Stream:** Real-time system log ticker with error severity filters.
- **Quick Action Triggers:** 1-click buttons to launch terminal drawers, run pre-flight diagnostics, or toggle global private mode.

#### Real-World IT Enterprise Use Cases
- **NOC & SOC Monitoring:** Network Operation Center engineers use the telemetry panel to monitor local agent resource utilization and ensure memory usage stays within host SLA limits.
- **Infrastructure Auditing:** Enterprise IT leads run pre-flight health checks to verify all local microservices are online before starting batch agent workloads.

#### Startup Impact & Cost Optimization
- **Zero Monitoring Overhead:** Eliminates the need for expensive third-party APM services (Datadog/NewRelic) during early-stage development by utilizing native client-side telemetry.

#### Student & Learner Educational Value
- **Hardware Telemetry Learning:** Helps computer science students observe how web applications inspect host OS hardware capabilities via WebGL and browser APIs.

#### Step-by-Step Practical Example Workflow
1. Open Dashboard tab on startup.
2. Review the **System Status Indicator** (GREEN = Operational).
3. Click **"Analyze System Telemetry with AI"** to generate an automated operational report.
4. Inspect host GPU memory allocation before launching heavy local model tasks.

---

### 6.2 Local Cloud (Floci Sandbox & Emulation)

#### Overview & Architecture
Integrates the open-source **Floci** local cloud ecosystem directly into Agent Atlas Cortex, providing a real local AWS cloud emulation control plane for S3, Lambda, DynamoDB, SQS, EC2, and KMS.

#### Key Features & Capabilities
- **Local AWS Emulation Control:** Start, stop, reset, and inspect local cloud services without connecting to real cloud accounts.
- **Direct S3 Bucket Operations:** Create S3 storage buckets, upload files, list active bucket objects, and test bucket policy permissions.
- **Floci Doctor Diagnostics:** Runs automated environment health checks verifying local ports (`4566`), Docker sockets, and credential environments.
- **AWS CLI Command Generator:** Generates ready-to-run `awslocal` PowerShell commands for terminal execution.

#### Real-World IT Enterprise Use Cases
- **Cloud Migration & Offline Testing:** Enterprise cloud architects test serverless Lambda functions and S3 event triggers locally before deploying infrastructure to AWS production accounts.
- **Air-Gapped Development:** Allows government or defense contractors to build cloud-native applications in 100% offline air-gapped facilities.

#### Startup Impact & Cost Optimization
- **$0 Cloud Development Bills:** Prevents accidental cloud bill spikes during development by running all S3 uploads, DynamoDB queries, and Lambda executions locally.

#### Student & Learner Educational Value
- **Hands-On Cloud Architecture Lab:** Students practice creating S3 buckets, sending SQS messages, and debugging cloud architecture without needing a credit card or AWS account.

#### Step-by-Step Practical Example Workflow
1. Navigate to **Local Cloud** tab.
2. Click **"Run Floci Doctor Diagnostics"** to verify local port `4566` availability.
3. Enter bucket name `cortex-agent-storage` and click **"Create S3 Bucket"**.
4. Test object uploads and view bucket file inventory in real-time.

---

### 6.3 Governance & Runtime Controls

#### Overview & Architecture
Inspired by the **Microsoft Agent Governance Toolkit**, this module enforces application-layer governance policies, behavioral trust scoring (1000-point scale), privilege ring sandboxing, and emergency kill switches.

#### Key Features & Capabilities
- **Privilege Ring Sandboxing:** Enforces Ring 0 (Kernel/System), Ring 1 (Sandboxed Read-Only), Ring 2 (Standard User), and Ring 3 (Untrusted External Agent) boundaries.
- **Emergency Kill Switch:** Global 1-click control that instantly halts all active AI agent execution instances across the platform.
- **Agent Capability Matrix:** Granular permission toggles per agent for file system read/write, terminal execution, network calls, and secret reading.
- **Human Approval Gate:** Intercepts high-risk actions (e.g. `rm -rf`, `git push --force`) requiring explicit human operator approval.
- **Compliance Audit Rules:** Built-in rule checkers for EU AI Act conformance, SOC 2 secret redaction, and HIPAA data boundary enforcement.

#### Real-World IT Enterprise Use Cases
- **Enterprise Agent Security:** Secures autonomous enterprise agents from performing unauthorized database mutations or unapproved shell script executions.
- **Regulatory Compliance Auditing:** Provides compliance officers with immutable audit logs demonstrating that AI agents operate under strict policy boundaries.

#### Startup Impact & Cost Optimization
- **Instant SOC 2 & EU AI Act Readiness:** Startups can deploy AI features with built-in governance guardrails, avoiding costly compliance redesigns later.

#### Student & Learner Educational Value
- **AI Safety & Alignment Principles:** Demonstrates practical AI safety engineering by showing how policy evaluation loops intercept dangerous actions before they execute.

#### Step-by-Step Practical Example Workflow
1. Navigate to **Governance** tab.
2. Inspect active governance policies and privilege ring settings.
3. Toggle **"Human Approval Required for Shell Commands"** to `ON`.
4. Trigger an agent shell task and observe the approval gate intercept the request.

---

### 6.4 Security Center (Scan & Red Team)

#### Overview & Architecture
Integrates the **Tencent AI-Infra-Guard** security engine and Microsoft PyRIT framework to provide automated vulnerability scanning, prompt injection testing, and red-teaming workstation capabilities.

#### Key Features & Capabilities
- **Tencent AI-Infra-Guard Scanner:** Executes multi-pass security scans across agent code, system prompts, MCP servers, and model weights.
- **Red-Team Workstation:** Interactive payload tester to test jailbreak prompts (e.g., DAN, Base64 obfuscation, Unicode bypass) against security guardrails.
- **Dynamic Posture Scoring:** Calculates platform security score (0-100) based on active findings and scanner status.
- **Secret & API Key Leak Prevention:** Automatically detects unredacted OpenAI, Gemini, GitHub, or AWS API keys in agent outputs.

#### Real-World IT Enterprise Use Cases
- **Penetration Testing & Red Teaming:** Cybersecurity teams conduct automated red-teaming against internal LLM endpoints before launching customer-facing bots.
- **Supply Chain Security:** Scans third-party MCP servers and imported agent skills for malicious backdoors or prompt exfiltration vectors.

#### Startup Impact & Cost Optimization
- **In-House Security Auditing:** Enables lean startup engineering teams to conduct enterprise-grade security scans without hiring external penetration testing agencies.

#### Student & Learner Educational Value
- **Cybersecurity & AI Threat Defense:** Teaches students about modern AI vulnerability classes (OWASP Top 10 for LLMs, prompt injection, indirect injection).

#### Step-by-Step Practical Example Workflow
1. Navigate to **Security Center** tab.
2. Select target agent payload or prompt string in the Red-Team Workstation.
3. Click **"Execute Security Scan"**.
4. View Tencent AI-Infra-Guard risk evaluation report and recommended mitigation steps.

---

### 6.5 Content Provenance Inspector (Watermark & C2PA)

#### Overview & Architecture
A production-grade content authenticity parser validating cryptographic signatures, C2PA claims, EXIF metadata, and Google SynthID statistical watermarks across images, PDFs, and media assets.

#### Key Features & Capabilities
- **C2PA Manifest Parser:** Reads cryptographic manifests, claim generators, digital signature chains, and certificate issuer details.
- **Google SynthID Detector:** Inspects image pixel arrays for imperceptible statistical AI watermark patterns.
- **Client-Side Hashing:** Computes instant SHA-256, SHA-512, and MD5 file hashes locally using Web Crypto APIs.
- **Provenance Copilot:** AI assistant providing evidence-backed explanations of asset authenticity.

#### Real-World IT Enterprise Use Cases
- **Media & Journalism Verification:** Media organizations verify original photo sources and confirm whether submitted press images were generated or edited by AI.
- **IP & Copyright Compliance:** Enterprise legal teams verify that marketing assets possess valid digital provenance signatures.

#### Startup Impact & Cost Optimization
- **Zero External Verification API Fees:** Performs cryptographic hashing and manifest inspection 100% client-side without relying on paid third-party verification SaaS.

#### Student & Learner Educational Value
- **Digital Forensics & Cryptography:** Students learn how digital signatures, x509 certificates, and C2PA standards protect media integrity.

#### Step-by-Step Practical Example Workflow
1. Open **Provenance Inspector** tab.
2. Upload image file or paste asset URL.
3. Click **"Verify Cryptographic Provenance"**.
4. Review C2PA manifest details, SynthID score, and SHA-256 fingerprint.

---

### 6.6 MCP Center (Model Context Protocol)

#### Overview & Architecture
A visual control plane for the open **Model Context Protocol (MCP)**, allowing users to discover, inspect, install, configure, and execute MCP servers operating over Stdio and SSE transports.

#### Key Features & Capabilities
- **Visual Server Registry:** Catalogs official and community MCP servers (GitHub, PostgreSQL, SQLite, Slack, Brave Search, Filesystem).
- **1-Click Installation:** Generates and executes `npx -y @modelcontextprotocol/server-*` setup commands.
- **Live Tool Executor:** Interactively execute MCP server tools with JSON argument parsing and schema validation.
- **Transport Health Ticker:** Displays real-time connection status (CONNECTED, DISCONNECTED, ERROR) across active stdio channels.

#### Real-World IT Enterprise Use Cases
- **Standardized Tool Integration:** Enterprise AI teams use MCP to standardise tool calling protocols across internal databases, Jira APIs, and local codebases.
- **Legacy System Integration:** Connects legacy SQL databases securely to modern LLMs using standard MCP server wrappers.

#### Startup Impact & Cost Optimization
- **Plug-and-Play Extensibility:** Startups can instantly add 100+ integrations (GitHub, Postgres, Slack) without writing custom API integration code.

#### Student & Learner Educational Value
- **Protocol Architecture Learning:** Helps students understand how Anthropic's Model Context Protocol standardizes AI-to-tool client-server communication over JSON-RPC 2.0.

#### Step-by-Step Practical Example Workflow
1. Navigate to **MCP Center** tab.
2. Select **GitHub API MCP Server** from catalog.
3. Click **"Install MCP Server"**.
4. Use the Live Tool Executor to execute `search_repositories` tool call.

---

### 6.7 Data Hub (Datasets & Connectors)

#### Overview & Architecture
The central data engineering layer connecting datasets, SQL/NoSQL databases, S3 data lakes, and local flat files (CSV, JSON, Parquet) to AI agent workflows.

#### Key Features & Capabilities
- **Multi-Source Connectors:** Connects to PostgreSQL, SQLite, MongoDB, S3 Data Lakes, Snowflake, and local file uploads.
- **AI Schema Profiler:** Analyzes column data types, missing values, duplicate records, null ratios, and data distribution.
- **Clean & Transform Pipeline:** Generates automated Python/SQL cleaning scripts powered by AI.
- **RAG Export:** Direct 1-click export of cleaned datasets into vector memory indexes.

#### Real-World IT Enterprise Use Cases
- **Data Engineering Workflows:** Data engineering teams profile messy customer datasets and generate cleaning scripts before feeding data to ML pipelines.
- **Enterprise Knowledge Graph Ingestion:** Ingests company documentation into vector indexes for internal enterprise search.

#### Startup Impact & Cost Optimization
- **Automated Data Wrangling:** Saves hours of manual data cleaning time for small engineering teams by leveraging AI data profiling.

#### Student & Learner Educational Value
- **Data Science Foundations:** Teaches students how data profiling, schema validation, and missing value imputation prepare data for machine learning models.

#### Step-by-Step Practical Example Workflow
1. Open **Data Hub** tab.
2. Select **Upload Local CSV / Dataset**.
3. Click **"Run AI Data Profiler"** to generate quality metrics.
4. Click **"Generate Cleaning Script"** and export to Memory Hub.

---

### 6.8 Automation Hub (Workflows & Schedules)

#### Overview & Architecture
A visual workflow orchestration environment where multi-step automation pipelines can be created, scheduled, executed, monitored, retried, and audited.

#### Key Features & Capabilities
- **Multi-Engine Adapters:** Connects natively to Atlas Local Engine, n8n, Activepieces, and Windmill.
- **Timezone-Aware Cron Builder:** Translates complex Cron expressions (`0 9 * * 1-5`) into natural language explanations and calculates the next 5 execution timestamps in any IANA timezone.
- **AI Workflow Synthesizer:** Type natural language prompts to automatically synthesize multi-node workflow pipelines.
- **Real-Time Execution Stream:** View live step-by-step execution logs, latency metrics, and retry triggers.

#### Real-World IT Enterprise Use Cases
- **DevOps & IT Automation:** Automates nightly database backups, GitHub issue triage, and server health summary reports.
- **Business Process Automation:** Schedules automated weekly email digest reports compiled by AI research agents.

#### Startup Impact & Cost Optimization
- **Self-Hosted Zapier Replacement:** Replaces costly Zapier/Make subscriptions by running local automated workflows on existing developer hardware.

#### Student & Learner Educational Value
- **Distributed Systems Scheduling:** Teaches students how cron job scheduling, event triggers, and failure retry logic function in production systems.

#### Step-by-Step Practical Example Workflow
1. Open **Automation Hub** tab.
2. Type AI Prompt: *"Create a daily GitHub issue triage workflow at 9 AM"*.
3. Click **"Build AI Workflow"**.
4. Inspect generated visual node graph and click **"Execute Workflow Run"**.

---

### 6.9 Monitoring & Observability

#### Overview & Architecture
A production-grade observability center providing distributed log streaming, latency waterfall metrics, component health indicators, and AI-driven root cause error analysis.

#### Key Features & Capabilities
- **Distributed Telemetry Stream:** Real-time log stream capturing system events, agent errors, and MCP execution calls.
- **AI Root Cause Error Analyzer:** Invokes real AI inference to analyze stack traces and recommend immediate code fixes.
- **Trace Waterfall Visualizer:** Inspects multi-step agent request latency breakdowns (LLM generation, tool execution, memory lookup).
- **Metric Aggregators:** Displays active requests/sec, error rates (%), and average response latency (ms).

#### Real-World IT Enterprise Use Cases
- **SRE & Production Observability:** Site Reliability Engineers monitor local agent deployments, identify slow API endpoints, and diagnose system exceptions.
- **Post-Mortem Incident Analysis:** AI Error Analyzer generates detailed post-mortem summaries following system outages.

#### Startup Impact & Cost Optimization
- **Instant Error Resolution:** Reduces MTTR (Mean Time to Resolution) by using AI to instantly diagnose complex stack trace errors.

#### Student & Learner Educational Value
- **DevOps & SRE Learning:** Teaches students how distributed tracing, latency profiling, and error logging maintain high system availability.

#### Step-by-Step Practical Example Workflow
1. Navigate to **Monitoring** tab.
2. Select an error log entry from the Telemetry Stream.
3. Click **"Analyze Root Cause with AI"**.
4. Review AI diagnosis and implementation fix instructions.

---

### 6.10 Local Models & AI Router Playground

#### Overview & Architecture
An interactive benchmark and testing playground for local Ollama models (`qwen2.5vl:7b`, `llama3.1`, `mistral`) and cloud endpoints (Google Gemini 1.5/2.5).

#### Key Features & Capabilities
- **Real-Time Benchmarking:** Measures token generation speed (tokens/sec) and first-token latency (ms).
- **Parameter Controls:** Interactive sliders for Temperature, Top-P, Max Tokens, and System Prompts.
- **Vision Model Testbed:** Drag-and-drop image upload tester for local Qwen2.5-VL visual understanding.
- **Provider Status Inspector:** Live health checks verifying local Ollama endpoint (`http://localhost:11434`) and Gemini API key validity.

#### Real-World IT Enterprise Use Cases
- **Model Evaluation & Selection:** AI research teams benchmark quantization efficiency (Q4_K_M vs Q8_0) to choose optimal models for edge deployment.
- **Prompt Engineering Testing:** Engineers iterate on system prompts and parameter settings in a controlled sandbox environment.

#### Startup Impact & Cost Optimization
- **Data Privacy & Zero Token Fees:** Enables startups to run unlimited local model inference without incurring per-token cloud API charges.

#### Student & Learner Educational Value
- **LLM Parameter Tuning:** Helps students visually see how temperature and top_p affect output randomness and token generation speed.

#### Step-by-Step Practical Example Workflow
1. Open **Local Models** tab.
2. Select model `qwen2.5vl:7b-q4_K_M`.
3. Type prompt: *"Explain vector embeddings in 2 sentences"*.
4. Click **"Generate AI Completion"** and view token speed metrics (tok/s).

---

### 6.11 Agent Builder & Copilot

#### Overview & Architecture
A visual drag-and-drop workspace for constructing, tuning, and deploying autonomous multi-agent teams with skill bindings and memory graphs.

#### Key Features & Capabilities
- **Visual Component Library:** Drag and drop 14 node categories (Planner, Memory, Tool, Governance, Output).
- **Builder Copilot:** AI assistant that synthesizes complete agent node architectures from natural language prompts.
- **System Prompt Tuner:** Built-in prompt optimizer refining agent instructions for higher tool call accuracy.
- **1-Click Agent Deployment:** Deploys constructed agent graphs directly to the local execution engine.

#### Real-World IT Enterprise Use Cases
- **Rapid Prototyping:** Product teams prototype autonomous customer support agents in minutes before handing code off to engineering.
- **Custom Workflow Automation:** Automates multi-department workflows by building dedicated agent graphs for sales, engineering, and support.

#### Startup Impact & Cost Optimization
- **10x Development Speed:** Accelerates agent development cycles from weeks to hours through visual building and AI copilot generation.

#### Student & Learner Educational Value
- **Agentic AI Architecture:** Teaches students how ReAct planning loops, tool calling, and memory systems connect inside an AI agent.

#### Step-by-Step Practical Example Workflow
1. Open **Agent Builder** tab.
2. Open **Builder Copilot** panel.
3. Prompt: *"Build a Python code reviewer agent with GitHub pull access"*.
4. Click **"Generate Architecture"** and view synthesized node graph.

---

### 6.12 Project Lab

#### Overview & Architecture
A deep developer workstation that analyzes GitHub repositories, inspects technology stacks, generates automated Windows setup scripts, and captures debug snapshots.

#### Key Features & Capabilities
- **GitHub Repository Analyzer:** Parses public GitHub repositories to extract tech stacks, primary languages, dependencies, and setup recipes.
- **Automated PowerShell Setup:** Generates 1-click Windows PowerShell commands to create `.venv` virtual environments and pull dependencies.
- **RAG & Memory View:** Connects project documentation directly into vector memory stores.
- **Debug Snapshot Capture:** Takes immutable state snapshots of project workspace files for easy rollback.

#### Real-World IT Enterprise Use Cases
- **Developer Onboarding:** Accelerates new developer setup by generating 1-click automated environment setup scripts for complex repositories.
- **Legacy Code Inspection:** Rapidly audits legacy codebases to map out dependencies and deployment requirements.

#### Startup Impact & Cost Optimization
- **Zero Setup Friction:** Cuts developer onboarding time from days to minutes across new open-source project deployments.

#### Student & Learner Educational Value
- **Open-Source Code Exploration:** Helps students inspect real GitHub repositories, understand project structure, and run setup scripts.

#### Step-by-Step Practical Example Workflow
1. Open **Project Lab** tab.
2. Paste repo URL: `https://github.com/microsoft/ai-agents-for-beginners`.
3. Click **"Analyze Repository"**.
4. Click **"Run Windows PowerShell Setup"** to execute automated virtualenv creation.

---

### 6.13 Memory Hub

#### Overview & Architecture
The persistent memory management layer providing semantic vector search, knowledge graph visualization, key-value state stores, and memory conflict resolution.

#### Key Features & Capabilities
- **Vector Embeddings Search (RAG):** Query local memory records using ChromaDB vector embeddings.
- **Memory Knowledge Graph:** Visual node graph mapping relationships between entities, projects, and user preferences.
- **Secret Redaction Filter:** Automatically redacts sensitive API keys (`AIzaSy...`, `sk-...`, `ghp_...`) before storing memory records.
- **Memory Health Auditor:** Evaluates memory index health score (0-100), duplicate count, and compression ratio (`3.8 : 1`).

#### Real-World IT Enterprise Use Cases
- **Long-Term Enterprise Context:** Preserves agent context across sessions so customer service or coding agents remember past interactions.
- **Compliance & Data Sanitization:** Ensures secrets and confidential credentials never leak into long-term vector stores.

#### Startup Impact & Cost Optimization
- **61% Token Savings:** Reduces token costs by storing context in local vector memory rather than resending massive prompt histories.

#### Student & Learner Educational Value
- **Vector DB & RAG Architecture:** Teaches students how embeddings, cosine similarity, vector stores, and knowledge graphs preserve long-term context.

#### Step-by-Step Practical Example Workflow
1. Open **Memory Hub** tab.
2. Enter query in **Semantic Vector Search**: *"What is our local model strategy?"*.
3. Review retrieved memory records, similarity scores, and source attributions.

---

### 6.14 Skills Library

#### Overview & Architecture
A curated marketplace and management workstation for modular AI agent skills, including tool permission manifests, hardware fit checks, and interactive testbeds.

#### Key Features & Capabilities
- **Modular Skill Catalog:** Browse pre-installed and community skill packs (Microsoft Agent Governance, Watermarks-Remover, Floci AWS, CanIRun AI, Tencent Guard, Tupper Sandbox, PixiJS v8).
- **Interactive Tool Testbeds:** Embedded modals to execute Tupper Python Sandbox scripts or render PixiJS v8 WebGL canvases live.
- **Direct Skill Actions:**
  - 📋 **Copy Skill Code:** Copies skill system prompt and execution instructions.
  - 💾 **Download Skill JSON:** Exports JSON skill manifest.
  - ⚡ **Copy PowerShell Git Setup:** Copies 1-click `git clone` PowerShell command.
- **Permission Manifest Auditor:** Inspects filesystem, network, terminal, and secret access permissions per skill.

#### Real-World IT Enterprise Use Cases
- **Enterprise Tool Standardization:** Security teams vet and approve skill packs before deploying them across corporate AI agent fleets.
- **Safe Code Execution:** Runs untrusted agent-generated Python code safely inside the Tupper micro-container sandbox.

#### Startup Impact & Cost Optimization
- **Reusable Agent Capabilities:** Reuse pre-built skills (web scraping, OCR, database querying) without spending developer hours writing custom tools.

#### Student & Learner Educational Value
- **Modular Tool Design:** Demonstrates how skill permission manifests enforce sandboxed boundaries for agent tools.

#### Step-by-Step Practical Example Workflow
1. Open **Skills Library** tab.
2. Select **Microsoft Agent Governance Toolkit**.
3. Click **"Launch Inspector"** -> **"Live Test Lab"**.
4. Type test prompt and click **"Run Live Skill Test"**.

---

### 6.15 Discover Hub

#### Overview & Architecture
An open-source AI project curator indexing verified agent repositories, RAG frameworks, vision models, and MCP tools with hardware compatibility scoring.

#### Key Features & Capabilities
- **Verified Resource Catalog:** Search and filter open-source AI projects (AutoGPT, Crawl4AI, CrewAI, LlamaIndex, AutoGen, DeepResearch).
- **Hardware Fit Evaluator:** Automatically evaluates if host CPU cores, RAM, and VRAM are sufficient to run a project locally.
- **1-Click Installation Recipes:** Provides OS-specific PowerShell installation recipes and troubleshooting fix commands.
- **Resource Comparison Tool:** Side-by-side comparison matrix comparing stars, licenses, dependencies, and hardware requirements.

#### Real-World IT Enterprise Use Cases
- **Open-Source Tool Evaluation:** R&D engineering teams evaluate new open-source AI frameworks for enterprise adoption.
- **Hardware Capacity Planning:** Prevents deployment failures by verifying hardware compatibility before downloading large model weights.

#### Startup Impact & Cost Optimization
- **Discover Zero-Cost Tools:** Rapidly discover top-tier open-source tools to replace expensive SaaS solutions.

#### Student & Learner Educational Value
- **AI Ecosystem Discovery:** Serves as an educational directory for students exploring the open-source AI landscape.

#### Step-by-Step Practical Example Workflow
1. Open **Discover Hub** tab.
2. Select **Crawl4AI Web Scraper Engine**.
3. Inspect **Hardware Compatibility Badge** (FIT = 100%).
4. Copy PowerShell Installation Recipe and run in terminal.

---

### 6.16 Marketplace & Community

#### Overview & Architecture
A community hub for discovering verified agent skills, workflow templates, and sharing custom-built agent tools with the open-source community.

#### Key Features & Capabilities
- **Verified Tool Registry:** Explore community-published agent tools and workflow blueprints.
- **AI Tool Recommendation Engine:** Analyzes active workspace goals to suggest complementary agent skills.
- **Community Rating & Reviews:** Community star ratings (1-5 stars) and security verification badges.
- **Publish Skill Wizard:** 1-click wizard to package and share custom skills with the community registry.

#### Real-World IT Enterprise Use Cases
- **Internal Corporate Registry:** Enterprises maintain private internal marketplaces for sharing approved agent workflows across departments.

#### Startup Impact & Cost Optimization
- **Community Innovation:** Accelerate product development by leveraging community-created agent templates.

#### Student & Learner Educational Value
- **Open-Source Contribution:** Teaches students how to package, document, and publish open-source AI skills.

#### Step-by-Step Practical Example Workflow
1. Open **Marketplace** tab.
2. Filter by category **"Automation"**.
3. Click **"Import Community Workflow Template"**.

---

### 6.17 Settings & Credential Vault

#### Overview & Architecture
The security configuration center managing encrypted API credential storage, AI provider router modes, and global platform preferences.

#### Key Features & Capabilities
- **Encrypted Credential Vault:** Securely store API secrets (Gemini, OpenAI, GitHub, AWS) with secret redaction.
- **AI Router Configuration:** Switch preferred inference mode between `AUTO` (Hybrid Cloud/Local), `LOCAL_ONLY` (100% Private Air-Gapped), and `CLOUD_ONLY`.
- **Custom Ollama Endpoint:** Configure custom local Ollama URLs (`http://localhost:11434`).
- **Telemetry Controls:** Toggle telemetry logging level and dark/light UI theme options.

#### Real-World IT Enterprise Use Cases
- **Enterprise Credential Security:** Prevents API key leaks by centralizing secret management inside an encrypted vault.
- **Strict Privacy Mode Enforcer:** Operations managers enforce `LOCAL_ONLY` mode to ensure sensitive corporate data never leaves localhost.

#### Startup Impact & Cost Optimization
- **Zero API Secret Leakage:** Guards against catastrophic security breaches caused by accidentally committing secrets to public Git repositories.

#### Student & Learner Educational Value
- **Security Best Practices:** Teaches students environment variable management, API key rotation, and air-gapped isolation.

#### Step-by-Step Practical Example Workflow
1. Open **Settings** tab.
2. Set Preferred AI Mode to **"LOCAL_ONLY"**.
3. Save configuration and observe all external API requests instantly switch to offline local Ollama model routing.

---

## 7. LINKEDIN & OPEN-SOURCE RESOURCE INTEGRATION MATRIX

Agent Atlas Cortex natively indexes and integrates all key open-source projects, research publications, and developer resources:

| Resource Name | Source / Author | Integration Location | Primary Capability |
| :--- | :--- | :--- | :--- |
| **Ultimate AI Agents Resource Library** | Chorouk Malmoum (LinkedIn) | Discover Hub / Skills Library | Master index of 50+ hand-picked AI agent resources & Stanford Agentic AI courses. |
| **Microsoft Agent Governance Toolkit** | Aymane Mrini / Microsoft (LinkedIn) | Governance Tab / Skills Library | Behavioral trust scoring, 4 privilege rings, kill switch, EU AI Act compliance. |
| **Mem0 Long-Term Memory Engine** | Dr. Alvaro Cintas (LinkedIn) | Memory Hub / Project Lab | Persistent context graph memory achieving 61.38% token reduction and 76% persona accuracy. |
| **Watermarks-Remover Sanitizer** | Dr. Alvaro Cintas (LinkedIn) | Provenance Tab / Skills Library | Removes zero-width text markers, C2PA metadata, and SynthID signals across media files. |
| **DeepResearch Agent Suite** | Alvaro Cintas (LinkedIn) | Discover Hub / Agent Builder | Autonomous multi-step deep research agent with recursive web search & report generation. |
| **93 Ready-to-Run AI Projects** | Rajesh Mane (LinkedIn) | Skills Library / Discover Hub | Curated GitHub repository containing 93 ready-to-run AI projects (OCR, RAG, CrewAI, AutoGen). |
| **Floci AWS Local Emulator** | Floci Team / Open Source Cloud | Local Cloud Tab / Skills Library | 13MB Go binary running 45 AWS cloud services in-memory with sub-second boot times. |
| **CanIRun AI Hardware Profiler** | Dr. Alvaro Cintas (LinkedIn) | Hardware Engine / Discover Hub | Assesses RAM, CPU, and VRAM to grade model quantization compatibility (Q4_K_M vs Q8_0). |
| **Tencent AI-Infra-Guard** | Tencent / Security Team | Security Center / Skills Library | Automated red-teaming scanner testing Agent workflows, MCP servers, and jailbreak resilience. |
| **Tupper AI Sandbox** | Lightbear Co (YouTube Shorts) | Skills Library / Security Center | Micro-container sandbox executing untrusted AI-generated code safely in isolation. |
| **PixiJS v8 Agent Skills** | PixiJS Community | Skills Library / Agent Builder | High-performance WebGL 2D canvas visualizer rendering dynamic charts and node graphs. |

---

## 8. TECHNICAL SERVICE ARCHITECTURE & DEEP-DIVE

### 8.1 AI Router (`src/services/aiRouter.ts`)
The core intelligence dispatching engine handling zero-latency cloud/local switching:

```typescript
import { generateAiResponse } from './services/aiRouter';

// Execute AI query with automatic zero-latency fallback
const response = await generateAiResponse('Analyze platform telemetry logs');
console.log(response.text);           // Completion text
console.log(response.route.provider); // 'Gemini' | 'Ollama (Local)' | 'Atlas Local Core'
```

### 8.2 Hardware Engine (`src/services/hardwareEngine.ts`)
Inspects host hardware specifications via WebGL renderer strings and browser APIs:

```typescript
import { detectExtendedHardware } from './services/hardwareEngine';

const specs = detectExtendedHardware();
console.log(`Cores: ${specs.cpuCores}, RAM: ${specs.totalRamGB}GB, GPU: ${specs.gpuName}`);
```

### 8.3 Governance Service (`src/services/governanceService.ts`)
Enforces sub-millisecond policy rule checks:

```typescript
import { evaluateActionPolicy } from './services/governanceService';

const result = evaluateActionPolicy('AGENT_SHELL_EXECUTE', { command: 'rm -rf /' });
console.log(result.allowed); // false (Denied by Privilege Ring 1 Policy)
```

### 8.4 Server Environment Detector (`src/services/serverEnvironmentDetector.ts`)
Dynamically profiles host system specs, WebGL GPU acceleration backends (`CUDA`, `Metal`, `ROCm`, `DirectML`), system RAM allocations, storage quotas, and active Ollama model catalogs whenever deployed on any server, laptop, Docker container, or cloud target:

```typescript
import { detectHostServerProfile } from './services/serverEnvironmentDetector';

const profile = await detectHostServerProfile();
console.log(`Host OS: ${profile.osName}, Max Model Capacity: ${profile.maxRecommendedModelSize}`);
```

---

## 9. TROUBLESHOOTING, DIAGNOSTICS & FAQS

### Q1: Local Ollama Model output is failing or returning connection errors.
**Solution:** Ensure Ollama is running locally. Open PowerShell and run:
```powershell
ollama serve
```
Verify the model is pulled: `ollama pull qwen2.5vl:7b-q4_K_M`.

### Q2: How do I enforce 100% offline air-gapped privacy mode?
**Solution:** Open **Settings** tab and change **Preferred AI Mode** to `LOCAL_ONLY`. This disables all external Google Gemini Cloud API network requests.

### Q3: `npx tsc -b` or Vite build fails.
**Solution:** Run a clean build step:
```powershell
npm run build
```
All code in the repository is strictly typed against TypeScript 5.8 standards.

---

## 10. CONTRIBUTION & LICENSE STANDARDS

Distributed under the **MIT License**.

- **Pull Requests:** Ensure all code passes `npx tsc -b` with 0 errors before submitting.
- **Bug Reports & Feature Requests:** Open an issue on GitHub.

---

*Agent Atlas Cortex — Building the Future of Autonomous, Governed, Private AI Systems.*
