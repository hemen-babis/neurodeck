import OpenAI from 'openai';

function getClient() {
  return new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: 'https://api.groq.com/openai/v1',
  });
}

export async function* streamResponse(
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>,
  model: string
): AsyncGenerator<string, void, unknown> {
  const groq = getClient();
  const stream = await groq.chat.completions.create({
    model,
    messages,
    stream: true,
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      yield content;
    }
  }
}

export async function getResponse(
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>,
  model: string
): Promise<string> {
  const groq = getClient();
  const response = await groq.chat.completions.create({
    model,
    messages,
  });

  return response.choices[0]?.message?.content || '';
}
