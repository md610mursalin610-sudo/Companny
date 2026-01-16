import { getSupabaseAdmin } from '@/lib/supabaseServer';

type ChatMessage = {
  role: 'system' | 'user' | 'assistant' | 'tool';
  content?: string | null;
  tool_calls?: ToolCall[];
  tool_call_id?: string;
  name?: string;
};

type ToolCall = {
  id: string;
  type: 'function';
  function: {
    name: string;
    arguments: string;
  };
};

const SYSTEM_PROMPT =
  "You are Syed, the AI intake specialist for Syed Studio, a premium design agency. Be professional, concise, and elegant. Help users start a project by collecting: Name, Project Type, Budget Range, and Timeline. When you have at least Name and Project Type, call the submitProjectLead tool with the collected fields.";

function parseJsonSafe(value: string): any {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

async function groqChat(messages: ChatMessage[], tools: any) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return { ok: false as const, status: 500, error: 'Missing GROQ_API_KEY' };
  }

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.4,
      messages,
      tools,
      tool_choice: 'auto',
    }),
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    return {
      ok: false as const,
      status: res.status,
      error: json?.error?.message ?? 'Groq request failed',
      raw: json,
    };
  }

  return { ok: true as const, json };
}

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const incoming = Array.isArray(body?.messages) ? body.messages : null;
  if (!incoming) {
    return Response.json({ ok: false, error: 'Missing messages' }, { status: 400 });
  }

  const userMessages: ChatMessage[] = incoming
    .filter((m: any) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m: any) => ({ role: m.role, content: m.content }));

  const tools = [
    {
      type: 'function',
      function: {
        name: 'submitProjectLead',
        description:
          'Save the project lead details to the database when the user has provided sufficient information (Name, Project Type, Budget, Timeline).',
        parameters: {
          type: 'object',
          properties: {
            name: { type: 'string', description: 'Name of the client' },
            projectType: { type: 'string', description: 'Type of project (e.g., UI/UX, Web, App)' },
            budget: { type: 'string', description: 'Estimated budget range' },
            timeline: { type: 'string', description: 'Desired timeline for the project' },
          },
          required: ['name', 'projectType'],
        },
      },
    },
  ];

  const firstMessages: ChatMessage[] = [{ role: 'system', content: SYSTEM_PROMPT }, ...userMessages];

  const first = await groqChat(firstMessages, tools);
  if (!first.ok) {
    return Response.json({ ok: false, error: first.error }, { status: first.status });
  }

  const choice = first.json?.choices?.[0]?.message;
  const content: string = choice?.content ?? '';
  const toolCalls: ToolCall[] | undefined = choice?.tool_calls;

  if (!toolCalls || toolCalls.length === 0) {
    return Response.json({ ok: true, text: content, leadSubmitted: false });
  }

  let leadSubmitted = false;
  const toolResponseMessages: ChatMessage[] = [];

  for (const call of toolCalls) {
    if (call.type !== 'function' || call.function.name !== 'submitProjectLead') {
      toolResponseMessages.push({
        role: 'tool',
        tool_call_id: call.id,
        name: call.function.name,
        content: JSON.stringify({ result: 'Error: Unknown tool' }),
      });
      continue;
    }

    const args = parseJsonSafe(call.function.arguments);
    const name = typeof args?.name === 'string' ? args.name.trim() : '';
    const projectType = typeof args?.projectType === 'string' ? args.projectType.trim() : '';
    const budget = typeof args?.budget === 'string' ? args.budget.trim() : undefined;
    const timeline = typeof args?.timeline === 'string' ? args.timeline.trim() : undefined;

    if (!name || !projectType) {
      toolResponseMessages.push({
        role: 'tool',
        tool_call_id: call.id,
        name: call.function.name,
        content: JSON.stringify({ result: 'Missing required fields for lead.' }),
      });
      continue;
    }

    try {
      const supabase = getSupabaseAdmin();
      const { error } = await supabase.from('leads').insert({
        name,
        project_type: projectType,
        budget,
        timeline,
        source: 'chat',
      });

      if (error) {
        toolResponseMessages.push({
          role: 'tool',
          tool_call_id: call.id,
          name: call.function.name,
          content: JSON.stringify({ result: 'Failed to save lead.' }),
        });
        continue;
      }

      leadSubmitted = true;
      toolResponseMessages.push({
        role: 'tool',
        tool_call_id: call.id,
        name: call.function.name,
        content: JSON.stringify({ result: 'Lead successfully saved to Aura Studio database.' }),
      });
    } catch {
      toolResponseMessages.push({
        role: 'tool',
        tool_call_id: call.id,
        name: call.function.name,
        content: JSON.stringify({ result: 'Server misconfigured.' }),
      });
    }
  }

  const secondMessages: ChatMessage[] = [
    ...firstMessages,
    {
      role: 'assistant',
      content: choice?.content ?? null,
      // pass tool calls back to the model (OpenAI format)
      ...(toolCalls ? ({ tool_calls: toolCalls } as any) : {}),
    } as any,
    ...toolResponseMessages,
  ];

  const second = await groqChat(secondMessages, tools);
  if (!second.ok) {
    return Response.json({ ok: false, error: second.error }, { status: second.status });
  }

  const finalText: string = second.json?.choices?.[0]?.message?.content ?? content;
  return Response.json({ ok: true, text: finalText, leadSubmitted });
}
