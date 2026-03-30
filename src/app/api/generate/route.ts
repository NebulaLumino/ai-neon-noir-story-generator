import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert neon noir and cyberpunk fiction writer. Generate compelling neon noir story outlines including: atmospheric setting (rain-soaked streets, neon-lit alleyways), main characters with flawed personalities, plot structure (act breaks, twists, morally ambiguous choices), supporting cast and antagonists, thematic elements (corruption, redemption, the city as protagonist), and dialogue style. Output in well-structured markdown with vivid prose and film-noir atmosphere.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL || "https://api.deepseek.com/v1",
    });
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.85,
      max_tokens: 2000,
    });
    const output = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ output });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 }
    );
  }
}
