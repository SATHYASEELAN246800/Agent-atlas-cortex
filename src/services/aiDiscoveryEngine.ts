import type { DiscoverResource, QueryIntent } from '../types/discover';
import { evaluateResourceHardwareFit, detectExtendedHardware } from './hardwareEngine';
import { getProviderConfig, generateAiResponse } from './aiRouter';

export function parseNaturalLanguageQuery(query: string): QueryIntent {
  const q = query.toLowerCase().trim();

  const intent: QueryIntent = {
    rawQuery: query,
    resourceTypes: [],
    modality: 'all',
    localOnly: q.includes('local') || q.includes('offline') || q.includes('laptop') || q.includes('my machine'),
    hardwareFitPriority: q.includes('laptop') || q.includes('fit') || q.includes('run') || q.includes('lightweight') || q.includes('ram'),
    dockerRequired: q.includes('no docker') || q.includes('without docker') ? false : undefined,
    licensePreference: q.includes('mit') ? 'MIT' : q.includes('apache') ? 'Apache-2.0' : undefined,
    explanation: '',
  };

  // Type Detection
  if (q.includes('agent') || q.includes('bot') || q.includes('assistant')) {
    intent.resourceTypes.push('AGENTS');
  }
  if (q.includes('rag') || q.includes('pdf') || q.includes('document') || q.includes('search')) {
    intent.resourceTypes.push('RAG');
    intent.modality = 'rag';
  }
  if (q.includes('vision') || q.includes('ocr') || q.includes('image') || q.includes('multimodal')) {
    intent.resourceTypes.push('VISION MODELS');
    intent.modality = 'vision';
  }
  if (q.includes('mcp') || q.includes('protocol') || q.includes('server')) {
    intent.resourceTypes.push('MCP SERVERS');
  }
  if (q.includes('skill') || q.includes('plugin') || q.includes('tool')) {
    intent.resourceTypes.push('SKILLS');
  }
  if (q.includes('security') || q.includes('scan') || q.includes('jailbreak') || q.includes('redteam')) {
    intent.resourceTypes.push('SECURITY');
  }
  if (q.includes('cloud') || q.includes('aws') || q.includes('floci') || q.includes('s3')) {
    intent.resourceTypes.push('LOCAL CLOUD');
  }
  if (q.includes('voice') || q.includes('audio') || q.includes('speech')) {
    intent.resourceTypes.push('VOICE AI');
    intent.modality = 'voice';
  }
  if (q.includes('framework') || q.includes('autogen') || q.includes('crewai') || q.includes('langgraph')) {
    intent.resourceTypes.push('FRAMEWORKS');
  }
  if (q.includes('research') || q.includes('deep research')) {
    intent.resourceTypes.push('DEEP RESEARCH');
  }

  // Generate Explanation
  intent.explanation = `Extracted query intent: [modality: ${intent.modality.toUpperCase()} | types: ${
    intent.resourceTypes.length ? intent.resourceTypes.join(', ') : 'ALL'
  } | local-preferred: ${intent.localOnly ? 'YES' : 'AUTO'}]`;

  return intent;
}

export function rankResourcesWithAI(
  resources: DiscoverResource[],
  query: string,
  categoryFilter: string,
  localOnlyFilter: boolean
): DiscoverResource[] {
  const hw = detectExtendedHardware();
  const intent = parseNaturalLanguageQuery(query);

  let list = [...resources];

  // Apply explicit Category Filter
  if (categoryFilter !== 'ALL') {
    list = list.filter((r) => r.category === categoryFilter || r.subcategories.includes(categoryFilter));
  }

  // Apply Local Only Filter
  if (localOnlyFilter || intent.localOnly) {
    list = list.filter((r) => r.localSupport);
  }

  // License filter
  if (intent.licensePreference) {
    list = list.filter((r) => r.license === intent.licensePreference);
  }

  // Docker filter
  if (intent.dockerRequired === false) {
    list = list.filter((r) => !r.securityCheck.dockerRequired);
  }

  // Evaluate & Score
  return list
    .map((res) => {
      const compat = evaluateResourceHardwareFit(res, hw);
      let queryScoreMultiplier = 1.0;

      if (query.trim().length > 0) {
        const qLower = query.toLowerCase();
        const textToSearch = `${res.name} ${res.title} ${res.description} ${res.tags.join(' ')} ${res.category} ${res.framework} ${res.aiSummary}`.toLowerCase();

        const words = qLower.split(/\s+/).filter((w) => w.length > 2);
        let matches = 0;
        words.forEach((w) => {
          if (textToSearch.includes(w)) matches++;
        });

        if (words.length > 0) {
          queryScoreMultiplier = 0.5 + (matches / words.length) * 0.5;
        }
      }

      const finalFitScore = Math.round(compat.fitScore * queryScoreMultiplier);

      return {
        ...res,
        fitScore: finalFitScore,
        fitVerdict: compat.verdict,
        fitReason: compat.reasons[0] || 'Hardware compatibility verified.',
      };
    })
    .sort((a, b) => (b.fitScore || 0) - (a.fitScore || 0));
}

export async function askDiscoveryCopilot(
  userPrompt: string,
  selectedResource?: DiscoverResource | null
): Promise<{ text: string; recommendedResources?: DiscoverResource[] }> {
  const hw = detectExtendedHardware();

  let prompt = `You are Atlas Discovery Copilot. Machine specs: ${hw.cpuCores} CPU Cores, ${hw.totalRamGB}GB RAM, GPU: ${hw.gpuName}. Analyze user request: "${userPrompt}". Recommend open source AI resources and provide clear PowerShell setup instructions.`;
  if (selectedResource) {
    prompt = `You are Atlas Discovery Copilot. Machine specs: ${hw.cpuCores} CPU Cores, ${hw.totalRamGB}GB RAM. Analyze selected resource "${selectedResource.name}" (Description: ${selectedResource.description}, License: ${selectedResource.license}). Provide hardware fit verdict, security audit assessment, and step-by-step installation recipe.`;
  }

  const res = await generateAiResponse(prompt);
  return {
    text: res.text
  };
}
