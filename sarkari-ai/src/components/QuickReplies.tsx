"use client";

import { Language } from "@/types";

interface QuickRepliesProps {
  language: Language;
  onSelect: (message: string) => void;
}

const QUICK_REPLIES = {
  en: [
    { label: "🛂 Passport", message: "How do I get a new passport?" },
    {
      label: "🪪 Citizenship",
      message: "What documents do I need for citizenship?",
    },
    { label: "🚗 Driving License", message: "How to apply for a driving license?" },
    { label: "🏠 Land Registration", message: "How does land registration work?" },
    {
      label: "💰 PAN Card",
      message: "How to register for a PAN number?",
    },
    {
      label: "🏢 Company Registration",
      message: "How to register a company in Nepal?",
    },
  ],
  np: [
    { label: "🛂 राहदानी", message: "नयाँ राहदानी कसरी बनाउने?" },
    {
      label: "🪪 नागरिकता",
      message: "नागरिकताको लागि के के कागजात चाहिन्छ?",
    },
    {
      label: "🚗 लाइसेन्स",
      message: "सवारी चालक अनुमतिपत्र कसरी बनाउने?",
    },
    { label: "🏠 जग्गा दर्ता", message: "जग्गा दर्ता कसरी गर्ने?" },
    { label: "💰 PAN", message: "PAN नम्बर कसरी लिने?" },
    {
      label: "🏢 कम्पनी दर्ता",
      message: "नेपालमा कम्पनी कसरी दर्ता गर्ने?",
    },
  ],
};

export default function QuickReplies({
  language,
  onSelect,
}: QuickRepliesProps) {
  const replies = QUICK_REPLIES[language];

  return (
    <div className="px-4 py-3">
      <p className="text-xs text-gray-500 mb-2 font-medium">
        {language === "np" ? "छिटो सोध्नुहोस्:" : "Quick questions:"}
      </p>
      <div className="flex flex-wrap gap-2">
        {replies.map((reply, index) => (
          <button
            key={index}
            onClick={() => onSelect(reply.message)}
            className="text-xs px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full
              hover:bg-blue-100 transition-colors duration-200 border border-blue-200
              whitespace-nowrap"
          >
            {reply.label}
          </button>
        ))}
      </div>
    </div>
  );
}
