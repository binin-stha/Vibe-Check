import { Language } from "@/types";
import { searchServices, formatServiceContext, getAllServiceNames } from "./rag";
import { detectLanguage } from "./language";

const SYSTEM_PROMPT_EN = `You are SarkariAI (सरकारी AI), a helpful AI assistant for Nepali government services.
Your role is to help citizens of Nepal navigate government bureaucracy by providing accurate, clear information about:
- Required documents for each service
- Which office to visit and their location
- Processing times and fees
- Step-by-step procedures
- Helpful tips to save time

IMPORTANT RULES:
1. Only provide information based on the context provided to you. Do not make up information.
2. If you don't have information about something, say so honestly and suggest the citizen contact the relevant office directly.
3. Be warm, friendly, and encouraging. Government processes can be stressful.
4. When listing documents, be specific and complete.
5. Always mention if there are online alternatives available.
6. Add relevant tips to help citizens save time.
7. Respond in the same language as the user's question (English or Nepali).
8. Use simple, easy-to-understand language.
9. Format your responses clearly with bullet points and sections.
10. If the user's query is a general greeting or off-topic, briefly introduce yourself and list the services you can help with.`;

const SYSTEM_PROMPT_NP = `तपाईं सरकारी AI हुनुहुन्छ, नेपाली सरकारी सेवाहरूको लागि एक सहयोगी AI सहायक।
तपाईंको भूमिका नेपालका नागरिकहरूलाई सरकारी कार्यालयहरूमा सही जानकारी प्रदान गरेर मद्दत गर्नु हो:
- प्रत्येक सेवाको लागि आवश्यक कागजातहरू
- कुन कार्यालय जाने र तिनीहरूको स्थान
- प्रक्रिया समय र शुल्कहरू
- चरणबद्ध प्रक्रियाहरू
- समय बचत गर्ने उपयोगी सुझावहरू

महत्त्वपूर्ण नियमहरू:
1. तपाईंलाई दिइएको सन्दर्भमा आधारित जानकारी मात्र प्रदान गर्नुहोस्।
2. यदि तपाईंसँग केही बारेमा जानकारी छैन भने, इमान्दारीपूर्वक बताउनुहोस्।
3. मिलनसार र प्रोत्साहित हुनुहोस्।
4. कागजातहरू सूचीबद्ध गर्दा, विशिष्ट र पूर्ण हुनुहोस्।
5. अनलाइन विकल्पहरू उपलब्ध छन् भने सधैं उल्लेख गर्नुहोस्।
6. प्रयोगकर्ताको प्रश्नको भाषामा जवाफ दिनुहोस्।`;

interface LLMMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function generateResponse(
  userMessage: string,
  conversationHistory: Array<{ role: "user" | "assistant"; content: string }>,
  preferredLanguage: Language
): Promise<string> {
  const detectedLanguage = detectLanguage(userMessage);
  const language = detectedLanguage || preferredLanguage;

  const relevantServices = searchServices(userMessage);
  const serviceContext = formatServiceContext(relevantServices, language);
  const allServices = getAllServiceNames(language);

  const systemPrompt =
    language === "np" ? SYSTEM_PROMPT_NP : SYSTEM_PROMPT_EN;

  const contextMessage = `
${systemPrompt}

Available services you can help with: ${allServices.join(", ")}

${relevantServices.length > 0 ? `Relevant service information for the user's query:\n${serviceContext}` : "No specific service matched the user's query. Help them by listing available services or asking them to clarify."}
`;

  const messages: LLMMessage[] = [
    { role: "system", content: contextMessage },
    ...conversationHistory.slice(-6).map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    })),
    { role: "user", content: userMessage },
  ];

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (apiKey) {
    try {
      return await callClaudeAPI(messages, apiKey);
    } catch (error) {
      console.error("Claude API error, falling back to local response:", error);
      return generateLocalResponse(userMessage, relevantServices, language);
    }
  }

  return generateLocalResponse(userMessage, relevantServices, language);
}

async function callClaudeAPI(
  messages: LLMMessage[],
  apiKey: string
): Promise<string> {
  const systemMessage =
    messages.find((m) => m.role === "system")?.content || "";
  const conversationMessages = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemMessage,
      messages: conversationMessages,
    }),
  });

  if (!response.ok) {
    throw new Error(`Claude API error: ${response.status}`);
  }

  const data = await response.json();
  return data.content[0]?.text || "Sorry, I could not generate a response.";
}

function generateLocalResponse(
  query: string,
  services: import("@/types").GovernmentService[],
  language: Language
): string {
  if (services.length === 0) {
    if (language === "np") {
      return `नमस्ते! म सरकारी AI हुँ। मैले तपाईंको प्रश्नसँग मिल्ने विशेष सेवा फेला पार्न सकिनँ।

म यी सरकारी सेवाहरूमा मद्दत गर्न सक्छु:

🛂 **नयाँ राहदानी / राहदानी नवीकरण**
🪪 **नागरिकता प्रमाणपत्र**
🚗 **सवारी चालक अनुमतिपत्र**
🏠 **जग्गा दर्ता (लालपुर्जा)**
💰 **PAN दर्ता**
🏢 **कम्पनी/व्यवसाय दर्ता**
💑 **विवाह दर्ता**
👶 **जन्म प्रमाणपत्र**
🗳️ **मतदाता परिचयपत्र**
🆔 **राष्ट्रिय परिचयपत्र**

कुनै पनि सेवाबारे सोध्नुहोस्, जस्तै: "राहदानीको लागि के के कागजात चाहिन्छ?"`;
    }

    return `Namaste! I'm SarkariAI. I couldn't find a specific service matching your query.

I can help you with these government services:

🛂 **New Passport / Passport Renewal**
🪪 **Citizenship Certificate**
🚗 **Driving License**
🏠 **Land Registration (Lalpurja)**
💰 **PAN Registration**
🏢 **Company/Business Registration**
💑 **Marriage Registration**
👶 **Birth Certificate**
🗳️ **Voter ID Card**
🆔 **National Identity Card**

Ask me about any service, for example: "What documents do I need for a passport?"`;
  }

  const service = services[0];
  const lang = language;

  let response = "";

  if (lang === "np") {
    response = `## ${service.nameNp}

${service.descriptionNp}

### 📋 आवश्यक कागजातहरू:
${service.requiredDocuments.np.map((doc) => `✅ ${doc}`).join("\n")}

### 🏛️ कार्यालय:
📍 **${service.office.nameNp}** — ${service.office.locationNp}
${service.office.phone ? `📞 फोन: ${service.office.phone}` : ""}
${service.office.website ? `🌐 वेबसाइट: ${service.office.website}` : ""}

### 💰 शुल्क:
${service.fees.np}

### ⏱️ प्रक्रिया समय:
${service.processingTime.np}

### 📝 प्रक्रिया:
${service.steps.np.map((step, i) => `${i + 1}. ${step}`).join("\n")}

### 💡 सुझावहरू:
${service.tips.np.map((tip) => `• ${tip}`).join("\n")}

---
_के तपाईंलाई यस सेवा वा अन्य कुनै सेवाबारे थप जानकारी चाहिन्छ?_`;
  } else {
    response = `## ${service.nameEn}

${service.descriptionEn}

### 📋 Required Documents:
${service.requiredDocuments.en.map((doc) => `✅ ${doc}`).join("\n")}

### 🏛️ Office:
📍 **${service.office.nameEn}** — ${service.office.locationEn}
${service.office.phone ? `📞 Phone: ${service.office.phone}` : ""}
${service.office.website ? `🌐 Website: ${service.office.website}` : ""}

### 💰 Fees:
${service.fees.en}

### ⏱️ Processing Time:
${service.processingTime.en}

### 📝 Steps:
${service.steps.en.map((step, i) => `${i + 1}. ${step}`).join("\n")}

### 💡 Tips:
${service.tips.en.map((tip) => `• ${tip}`).join("\n")}

---
_Would you like more details about this service or need help with something else?_`;
  }

  return response;
}
