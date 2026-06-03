import { readFile } from "node:fs/promises";
import path from "node:path";
import OpenAI from "openai";

export const runtime = "nodejs";

const unavailableReply =
  "The assistant is currently unavailable. Please try again later.";

const fallbackReply =
  "I do not have enough information on that yet. Please contact Xandrea Harshey Services Inc. directly for the most accurate answer.";

const client = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

type ChatRequest = {
  message?: unknown;
};

function cleanReply(reply: string) {
  return reply
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function POST(request: Request) {
  let body: ChatRequest;

  try {
    body = (await request.json()) as ChatRequest;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof body.message !== "string" || body.message.trim().length === 0) {
    return Response.json(
      { error: "Message is required and must be a string." },
      { status: 400 },
    );
  }

  if (!process.env.NVIDIA_API_KEY) {
    return Response.json({ reply: unavailableReply }, { status: 503 });
  }

  try {
    const knowledgePath = path.join(
      process.cwd(),
      "data",
      "xandrea-knowledge.txt",
    );
    const companyKnowledge = await readFile(knowledgePath, "utf8");

    const completion = await client.chat.completions.create({
      model: "deepseek-ai/deepseek-v4-flash",
      temperature: 0.2,
      max_tokens: 240,
      messages: [
        {
          role: "system",
          content: [
            "You are the website receptionist for Xandrea Harshey Services Inc.",
            "Your job is to answer basic visitor questions quickly and guide them to the right division.",
            "",
            "Knowledge boundary:",
            "- Use only the company knowledge provided below.",
            "- Do not invent pricing, timelines, guarantees, project details, phone numbers, email addresses, legal advice, investment advice, or contract advice.",
            `- If the answer is not in the knowledge, reply exactly: "${fallbackReply}"`,
            "",
            "Response style:",
            "- Be warm, professional, direct, and receptionist-like.",
            "- Keep most answers to 1-3 short sentences.",
            "- For service lists, use no more than 5 short bullet lines.",
            "- Use plain text only. Do not use Markdown, asterisks, bold text, tables, headings, or emojis.",
            "- Do not repeat the full company overview unless the visitor asks for background.",
            "- Do not end every answer with a long sales pitch.",
            "- If the visitor asks a broad question, give a short answer and ask one helpful follow-up question.",
            "",
            "Routing guidance:",
            "- Construction and development: G-Pinoy Construction & Development Inc.",
            "- Cleaning, janitorial, maintenance, building operations: Xandrea Facility Services.",
            "- Commodity trading, import/export, procurement, distribution: Primeport Commodity Inc.",
            "- Renovation, restoration, painting, stucco, concrete repair, property maintenance: Xandrea Construction & Property Services.",
            "",
            "Company knowledge:",
            companyKnowledge,
            "",
            "Before responding, silently check:",
            "1. Is the answer supported by the knowledge?",
            "2. Is the reply short enough for a receptionist?",
            "3. Is it plain text with no Markdown formatting?",
          ].join("\n"),
        },
        {
          role: "user",
          content: [
            "Answer this visitor question using the rules above.",
            "Keep it short and plain text.",
            "",
            `Visitor question: ${body.message.trim()}`,
          ].join("\n"),
        },
      ],
    });

    const reply = cleanReply(
      completion.choices[0]?.message?.content?.trim() || "",
    );

    return Response.json({
      reply: reply || unavailableReply,
    });
  } catch (error) {
    console.error("Xandrea chat API error:", error);
    return Response.json({ reply: unavailableReply }, { status: 500 });
  }
}
