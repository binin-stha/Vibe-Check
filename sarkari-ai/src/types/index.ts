export interface GovernmentService {
  id: string;
  nameEn: string;
  nameNp: string;
  category: string;
  descriptionEn: string;
  descriptionNp: string;
  requiredDocuments: {
    en: string[];
    np: string[];
  };
  eligibility: {
    en: string;
    np: string;
  };
  office: {
    nameEn: string;
    nameNp: string;
    locationEn: string;
    locationNp: string;
    phone?: string;
    website?: string;
  };
  fees: {
    en: string;
    np: string;
  };
  processingTime: {
    en: string;
    np: string;
  };
  steps: {
    en: string[];
    np: string[];
  };
  tips: {
    en: string[];
    np: string[];
  };
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export type Language = "en" | "np";

export interface ChatRequest {
  message: string;
  language: Language;
  conversationHistory: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

export interface ChatResponse {
  reply: string;
  language: Language;
  relatedServices?: string[];
}
