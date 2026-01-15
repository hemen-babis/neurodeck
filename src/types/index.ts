export interface Model {
  id: string;
  name: string;
  description: string;
  maxTokens: number;
  category: 'auto' | 'reasoning' | 'fast' | 'coding' | 'safety' | 'transcription';
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  model?: string; // Track which model was used
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  model: Model;
  createdAt: number;
  updatedAt: number;
}

export interface ChatRequest {
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>;
  model: string;
  stream?: boolean;
}

export interface ChatResponse {
  content: string;
  model: string;
}
