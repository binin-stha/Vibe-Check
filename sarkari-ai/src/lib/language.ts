import { Language } from "@/types";

const NEPALI_UNICODE_RANGE = /[\u0900-\u097F]/;

const NEPALI_KEYWORDS = [
  "कसरी",
  "कहाँ",
  "कति",
  "चाहिन्छ",
  "के",
  "कागजात",
  "मलाई",
  "चाहियो",
  "गर्ने",
  "कुन",
  "सरकारी",
  "सेवा",
  "राहदानी",
  "नागरिकता",
  "जग्गा",
  "लाइसेन्स",
  "दर्ता",
  "कार्यालय",
  "शुल्क",
  "प्रमाणपत्र",
];

export function detectLanguage(text: string): Language {
  const nepaliCharCount = (text.match(/[\u0900-\u097F]/g) || []).length;
  const totalCharCount = text.replace(/\s/g, "").length;

  if (totalCharCount === 0) return "en";

  if (nepaliCharCount / totalCharCount > 0.3) {
    return "np";
  }

  if (NEPALI_UNICODE_RANGE.test(text)) {
    return "np";
  }

  for (const keyword of NEPALI_KEYWORDS) {
    if (text.includes(keyword)) {
      return "np";
    }
  }

  return "en";
}

export function getGreeting(language: Language): string {
  if (language === "np") {
    return "नमस्ते! म सरकारी AI हुँ। नेपालका सरकारी सेवाहरूबारे कुनै पनि प्रश्न सोध्नुहोस्।";
  }
  return "Namaste! I am SarkariAI. Ask me anything about Nepal government services.";
}

export function getLanguageLabel(language: Language): string {
  return language === "np" ? "नेपाली" : "English";
}
