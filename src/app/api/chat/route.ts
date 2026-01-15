import { NextRequest } from 'next/server';
import { streamResponse } from '@/lib/groq';
import { ChatRequest } from '@/types';
import { classifyAndSelectModel } from '@/lib/models';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body: ChatRequest = await req.json();
    const { messages, model, stream = true } = body;

    if (!messages || !model) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'GROQ_API_KEY not configured' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Auto-select model based on the last user message
    let selectedModel = model;
    if (model === 'auto') {
      const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
      if (lastUserMessage) {
        const autoSelected = classifyAndSelectModel(lastUserMessage.content);
        selectedModel = autoSelected.id;
      } else {
        selectedModel = 'llama-3.3-70b-versatile'; // fallback
      }
    }

    if (stream) {
      const encoder = new TextEncoder();
      const readable = new ReadableStream({
        async start(controller) {
          try {
            // Send the selected model info first
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ selectedModel })}\n\n`)
            );

            for await (const chunk of streamResponse(messages, selectedModel)) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: chunk })}\n\n`));
            }
            controller.enqueue(encoder.encode('data: [DONE]\n\n'));
            controller.close();
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`)
            );
            controller.close();
          }
        },
      });

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        },
      });
    }

    const { getResponse } = await import('@/lib/groq');
    const content = await getResponse(messages, selectedModel);

    return new Response(JSON.stringify({ content, selectedModel }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
