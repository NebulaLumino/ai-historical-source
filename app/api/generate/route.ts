import { NextRequest, NextResponse } from 'next/server';

function getClient() {
  const OpenAI = require('openai');
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://api.deepseek.com/v1',
  });
}

export async function POST(req: NextRequest) {
  try {
    const { topic, era, sourceType } = await req.json();
    if (!topic) return NextResponse.json({ error: 'Topic is required' }, { status: 400 });

    const client = getClient();

    const systemPrompt = `You are an expert historian and archivist specializing in primary source analysis. Given a historical topic, era, and source type, provide a comprehensive analysis including: (1) Historical context and significance, (2) Key primary sources relevant to this topic, (3) How to evaluate and interpret these sources critically, (4) Gaps in the historical record, and (5) Suggested further reading. Be scholarly yet accessible. Format with clear sections.`;

    const userPrompt = `Analyze the following historical topic:\n\nTopic: ${topic}\nEra/Time Period: ${era || 'Any era'}\nPreferred Source Type: ${sourceType === 'all' ? 'All types of primary sources' : sourceType}\n\nProvide a thorough historical context and primary source analysis.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
