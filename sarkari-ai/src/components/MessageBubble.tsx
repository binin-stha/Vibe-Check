"use client";

import { ChatMessage } from "@/types";

interface MessageBubbleProps {
  message: ChatMessage;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatMarkdown(text: string): string {
  let html = escapeHtml(text);

  html = html.replace(
    /^## (.+)$/gm,
    '<h2 class="text-lg font-bold mt-3 mb-1">$1</h2>'
  );
  html = html.replace(
    /^### (.+)$/gm,
    '<h3 class="text-base font-semibold mt-2 mb-1">$1</h3>'
  );

  html = html.replace(
    /\*\*(.+?)\*\*/g,
    '<strong class="font-semibold">$1</strong>'
  );
  html = html.replace(/\*(.+?)\*/g, '<em class="italic">$1</em>');
  html = html.replace(/_(.+?)_/g, '<em class="italic text-gray-500">$1</em>');

  html = html.replace(
    /^(\d+)\. (.+)$/gm,
    '<div class="flex gap-2 ml-2 my-0.5"><span class="text-blue-600 font-medium min-w-[20px]">$1.</span><span>$2</span></div>'
  );

  html = html.replace(
    /^[•✅💡] (.+)$/gm,
    '<div class="flex gap-2 ml-2 my-0.5"><span>•</span><span>$1</span></div>'
  );

  html = html.replace(/^---$/gm, '<hr class="my-2 border-gray-200">');

  html = html.replace(/\n\n/g, '<div class="my-2"></div>');
  html = html.replace(/\n/g, "<br>");

  return html;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`flex items-start gap-2 max-w-[85%] ${
          isUser ? "flex-row-reverse" : ""
        }`}
      >
        {/* Avatar */}
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm ${
            isUser
              ? "bg-blue-600 text-white"
              : "bg-gradient-to-br from-red-500 to-blue-600 text-white"
          }`}
        >
          {isUser ? "👤" : "🏛️"}
        </div>

        {/* Message Content */}
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-blue-600 text-white rounded-br-md"
              : "bg-white border border-gray-200 text-gray-800 rounded-bl-md shadow-sm"
          }`}
        >
          {isUser ? (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          ) : (
            <div
              className="text-sm leading-relaxed prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{
                __html: formatMarkdown(message.content),
              }}
            />
          )}
          <div
            className={`text-xs mt-1 ${
              isUser ? "text-blue-200" : "text-gray-400"
            }`}
          >
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
