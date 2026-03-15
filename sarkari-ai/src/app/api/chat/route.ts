import { NextRequest, NextResponse } from "next/server";
import { generateResponse } from "@/lib/llm";
import { detectLanguage } from "@/lib/language";
import { ChatRequest, ChatResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();
    const { message, language, conversationHistory } = body;

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: "Message is too long (max 2000 characters)" },
        { status: 400 }
      );
    }

    const detectedLanguage = detectLanguage(message);
    const effectiveLanguage = detectedLanguage || language || "en";

    const reply = await generateResponse(
      message.trim(),
      conversationHistory || [],
      effectiveLanguage
    );

    const response: ChatResponse = {
      reply,
      language: effectiveLanguage,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "An error occurred processing your request. Please try again." },
      { status: 500 }
    );
  }
}
