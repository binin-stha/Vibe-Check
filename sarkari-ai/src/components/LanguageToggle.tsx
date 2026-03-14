"use client";

import { Language } from "@/types";

interface LanguageToggleProps {
  language: Language;
  onToggle: (language: Language) => void;
}

export default function LanguageToggle({
  language,
  onToggle,
}: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-1 bg-white/10 rounded-full p-1">
      <button
        onClick={() => onToggle("en")}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
          language === "en"
            ? "bg-white text-blue-900 shadow-sm"
            : "text-white/70 hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => onToggle("np")}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
          language === "np"
            ? "bg-white text-blue-900 shadow-sm"
            : "text-white/70 hover:text-white"
        }`}
      >
        नेपाली
      </button>
    </div>
  );
}
