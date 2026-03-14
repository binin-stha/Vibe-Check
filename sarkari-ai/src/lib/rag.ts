import { GovernmentService, Language } from "@/types";
import governmentServicesData from "@/data/government-services.json";

const services: GovernmentService[] =
  governmentServicesData.services as GovernmentService[];

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[^\w\s\u0900-\u097F]/g, "");
}

function getSearchTerms(query: string): string[] {
  const normalized = normalizeText(query);
  return normalized.split(/\s+/).filter((term) => term.length > 2);
}

const SERVICE_KEYWORDS: Record<string, string[]> = {
  "passport-new": [
    "passport",
    "new passport",
    "mrp",
    "travel document",
    "राहदानी",
    "नयाँ राहदानी",
    "पासपोर्ट",
  ],
  "passport-renewal": [
    "renew",
    "renewal",
    "expired passport",
    "नवीकरण",
    "म्याद सकिएको",
    "राहदानी नवीकरण",
  ],
  "citizenship-descent": [
    "citizenship",
    "nagarikta",
    "nagrikta",
    "citizen",
    "descent",
    "नागरिकता",
    "वंशज",
    "नागरिक",
  ],
  "driving-license": [
    "driving",
    "license",
    "licence",
    "drive",
    "motorcycle",
    "car",
    "सवारी",
    "लाइसेन्स",
    "चालक",
    "अनुमतिपत्र",
  ],
  "land-registration": [
    "land",
    "lalpurja",
    "property",
    "registration",
    "plot",
    "जग्गा",
    "लालपुर्जा",
    "दर्ता",
    "सम्पत्ति",
    "मालपोत",
  ],
  "pan-registration": [
    "pan",
    "tax",
    "permanent account",
    "ird",
    "स्थायी लेखा",
    "कर",
    "पान",
  ],
  "company-registration": [
    "company",
    "business",
    "register company",
    "pvt ltd",
    "private limited",
    "कम्पनी",
    "व्यवसाय",
  ],
  "marriage-registration": [
    "marriage",
    "marry",
    "wedding",
    "विवाह",
    "बिहे",
    "विवाह दर्ता",
  ],
  "birth-certificate": [
    "birth",
    "born",
    "baby",
    "newborn",
    "जन्म",
    "जन्म प्रमाणपत्र",
    "जन्म दर्ता",
  ],
  "voter-id": [
    "voter",
    "vote",
    "election",
    "मतदाता",
    "निर्वाचन",
    "मतदाता परिचयपत्र",
  ],
  "national-id": [
    "national id",
    "national identity",
    "nid",
    "राष्ट्रिय परिचयपत्र",
    "राष्ट्रिय",
    "परिचयपत्र",
  ],
};

export function searchServices(query: string): GovernmentService[] {
  const normalizedQuery = normalizeText(query);
  const searchTerms = getSearchTerms(query);

  const scored: Array<{ service: GovernmentService; score: number }> = [];

  for (const service of services) {
    let score = 0;

    const keywords = SERVICE_KEYWORDS[service.id] || [];
    for (const keyword of keywords) {
      if (normalizedQuery.includes(keyword.toLowerCase())) {
        score += 10;
      }
    }

    for (const term of searchTerms) {
      const searchableText = normalizeText(
        `${service.nameEn} ${service.nameNp} ${service.descriptionEn} ${service.descriptionNp} ${service.category}`
      );
      if (searchableText.includes(term)) {
        score += 3;
      }

      const docTextEn = service.requiredDocuments.en.join(" ").toLowerCase();
      const docTextNp = service.requiredDocuments.np.join(" ");
      if (docTextEn.includes(term) || normalizeText(docTextNp).includes(term)) {
        score += 1;
      }
    }

    if (score > 0) {
      scored.push({ service, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((item) => item.service);
}

export function formatServiceContext(
  services: GovernmentService[],
  language: Language
): string {
  if (services.length === 0) {
    return language === "np"
      ? "कुनै सान्दर्भिक सेवा जानकारी फेला परेन।"
      : "No relevant service information found.";
  }

  return services
    .map((service) => {
      const lang = language;
      return `
## ${lang === "np" ? service.nameNp : service.nameEn}
${lang === "np" ? service.descriptionNp : service.descriptionEn}

**${lang === "np" ? "आवश्यक कागजातहरू" : "Required Documents"}:**
${service.requiredDocuments[lang].map((doc) => `- ${doc}`).join("\n")}

**${lang === "np" ? "योग्यता" : "Eligibility"}:** ${service.eligibility[lang]}

**${lang === "np" ? "कार्यालय" : "Office"}:** ${lang === "np" ? service.office.nameNp : service.office.nameEn}
**${lang === "np" ? "स्थान" : "Location"}:** ${lang === "np" ? service.office.locationNp : service.office.locationEn}
${service.office.phone ? `**${lang === "np" ? "फोन" : "Phone"}:** ${service.office.phone}` : ""}
${service.office.website ? `**${lang === "np" ? "वेबसाइट" : "Website"}:** ${service.office.website}` : ""}

**${lang === "np" ? "शुल्क" : "Fees"}:** ${service.fees[lang]}

**${lang === "np" ? "प्रक्रिया समय" : "Processing Time"}:** ${service.processingTime[lang]}

**${lang === "np" ? "प्रक्रिया/चरणहरू" : "Steps"}:**
${service.steps[lang].map((step, i) => `${i + 1}. ${step}`).join("\n")}

**${lang === "np" ? "सुझावहरू" : "Tips"}:**
${service.tips[lang].map((tip) => `💡 ${tip}`).join("\n")}
`;
    })
    .join("\n---\n");
}

export function getAllServiceNames(language: Language): string[] {
  return services.map((s) => (language === "np" ? s.nameNp : s.nameEn));
}

export function getAllServices(): GovernmentService[] {
  return services;
}
