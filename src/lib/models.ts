import { Model } from '@/types';

export const AVAILABLE_MODELS: Model[] = [
  {
    id: 'auto',
    name: 'Auto',
    description: 'Automatically picks the best model for your query',
    maxTokens: 128000,
    category: 'auto',
  },
  {
    id: 'llama-3.3-70b-versatile',
    name: 'Llama 3.3 70B',
    description: 'Best for general reasoning and complex tasks',
    maxTokens: 128000,
    category: 'reasoning',
  },
  {
    id: 'llama-3.1-8b-instant',
    name: 'Llama 3.1 8B',
    description: 'Fastest responses, low latency',
    maxTokens: 128000,
    category: 'fast',
  },
  {
    id: 'llama-3.2-90b-vision-preview',
    name: 'Llama 3.2 90B Vision',
    description: 'Multimodal model with vision capabilities',
    maxTokens: 8192,
    category: 'reasoning',
  },
  {
    id: 'llama-3.2-11b-vision-preview',
    name: 'Llama 3.2 11B Vision',
    description: 'Fast multimodal model',
    maxTokens: 8192,
    category: 'fast',
  },
  {
    id: 'gemma2-9b-it',
    name: 'Gemma 2 9B',
    description: 'Lightweight, good for simple queries',
    maxTokens: 8192,
    category: 'fast',
  },
  {
    id: 'llama-guard-3-8b',
    name: 'Llama Guard 3',
    description: 'Safety-focused, controlled outputs',
    maxTokens: 8192,
    category: 'safety',
  },
  {
    id: 'whisper-large-v3-turbo',
    name: 'Whisper Large v3',
    description: 'Audio transcription',
    maxTokens: 448,
    category: 'transcription',
  },
];

export const getModelById = (id: string): Model | undefined => {
  return AVAILABLE_MODELS.find((model) => model.id === id);
};

export const DEFAULT_MODEL = AVAILABLE_MODELS[0]; // Auto mode by default

// Smart routing: classify query and pick best model
export function classifyAndSelectModel(query: string): Model {
  const q = query.toLowerCase();

  // Transcription requests
  if (
    q.includes('transcribe') ||
    q.includes('audio') ||
    q.includes('speech to text') ||
    q.includes('listen to')
  ) {
    return getModelById('whisper-large-v3-turbo')!;
  }

  // Safety/moderation checks
  if (
    q.includes('is this safe') ||
    q.includes('moderate') ||
    q.includes('appropriate') ||
    q.includes('harmful')
  ) {
    return getModelById('llama-guard-3-8b')!;
  }

  // Coding tasks - use the big versatile model
  if (
    q.includes('code') ||
    q.includes('function') ||
    q.includes('debug') ||
    q.includes('programming') ||
    q.includes('algorithm') ||
    q.includes('implement') ||
    q.includes('script') ||
    q.includes('api') ||
    q.includes('database') ||
    q.includes('sql') ||
    q.includes('python') ||
    q.includes('javascript') ||
    q.includes('typescript') ||
    q.includes('react') ||
    q.includes('html') ||
    q.includes('css')
  ) {
    return getModelById('llama-3.3-70b-versatile')!;
  }

  // Complex reasoning / analysis / long-form
  if (
    q.includes('explain') ||
    q.includes('analyze') ||
    q.includes('compare') ||
    q.includes('why') ||
    q.includes('how does') ||
    q.includes('elaborate') ||
    q.includes('in detail') ||
    q.includes('step by step') ||
    q.includes('pros and cons') ||
    q.includes('research') ||
    q.includes('essay') ||
    q.includes('write a') ||
    q.length > 200
  ) {
    return getModelById('llama-3.3-70b-versatile')!;
  }

  // Quick/simple queries - use fast model
  if (
    q.includes('what is') ||
    q.includes('define') ||
    q.includes('quick') ||
    q.includes('brief') ||
    q.includes('short') ||
    q.includes('tldr') ||
    q.includes('summarize') ||
    q.length < 50
  ) {
    return getModelById('llama-3.1-8b-instant')!;
  }

  // Default to the versatile model for everything else
  return getModelById('llama-3.3-70b-versatile')!;
}
