"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChatMessage, Language, ChatResponse } from "@/types";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import QuickReplies from "./QuickReplies";
import LanguageToggle from "./LanguageToggle";

const WELCOME_MESSAGE_EN = `Namaste! 🙏 I'm **SarkariAI** — your AI assistant for Nepal government services.

I can help you with:
🛂 Passport (new & renewal)
🪪 Citizenship Certificate
🚗 Driving License
🏠 Land Registration
💰 PAN Registration
🏢 Company Registration
💑 Marriage Registration
👶 Birth Certificate
🗳️ Voter ID Card
🆔 National Identity Card

**Ask me anything!** For example:
• "What documents do I need for a passport?"
• "How to get a citizenship certificate?"
• "Where is the driving license office?"`;

const WELCOME_MESSAGE_NP = `नमस्ते! 🙏 म **सरकारी AI** हुँ — नेपालका सरकारी सेवाहरूको लागि तपाईंको AI सहायक।

म तपाईंलाई यी सेवाहरूमा मद्दत गर्न सक्छु:
🛂 राहदानी (नयाँ र नवीकरण)
🪪 नागरिकता प्रमाणपत्र
🚗 सवारी चालक अनुमतिपत्र
🏠 जग्गा दर्ता
💰 PAN दर्ता
🏢 कम्पनी दर्ता
💑 विवाह दर्ता
👶 जन्म प्रमाणपत्र
🗳️ मतदाता परिचयपत्र
🆔 राष्ट्रिय परिचयपत्र

**कुनै पनि प्रश्न सोध्नुहोस्!** जस्तै:
• "राहदानीको लागि के के कागजात चाहिन्छ?"
• "नागरिकता कसरी बनाउने?"
• "लाइसेन्स कार्यालय कहाँ छ?"`;

export default function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [language, setLanguage] = useState<Language>("en");
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: language === "np" ? WELCOME_MESSAGE_NP : WELCOME_MESSAGE_EN,
        timestamp: new Date(),
      },
    ]);
    setShowQuickReplies(true);
  }, [language]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const sendMessage = async (content: string) => {
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setShowQuickReplies(false);

    try {
      const conversationHistory = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          language,
          conversationHistory,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ChatResponse = await response.json();

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: "assistant",
        content:
          language === "np"
            ? "माफ गर्नुहोस्, केही त्रुटि भयो। कृपया फेरि प्रयास गर्नुहोस्।"
            : "Sorry, something went wrong. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLanguageToggle = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  return (
    <div className="flex flex-col h-[100dvh] max-w-2xl mx-auto bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-blue-900 text-white px-4 py-3 flex items-center justify-between shadow-lg flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">
            🏛️
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">SarkariAI</h1>
            <p className="text-xs text-blue-200">
              {language === "np"
                ? "सरकारी सेवा सहायक"
                : "Government Service Assistant"}
            </p>
          </div>
        </div>
        <LanguageToggle language={language} onToggle={handleLanguageToggle} />
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-blue-600 flex items-center justify-center text-sm text-white">
                🏛️
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies */}
      {showQuickReplies && (
        <QuickReplies language={language} onSelect={sendMessage} />
      )}

      {/* Input */}
      <ChatInput
        onSend={sendMessage}
        disabled={isLoading}
        language={language}
      />
    </div>
  );
}
