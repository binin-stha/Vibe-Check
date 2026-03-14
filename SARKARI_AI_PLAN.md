# SarkariAI — Project Plan

## AI Public Service Assistant for Nepal

**RSP Promise:** "Online, Not Queue" — End middlemen in government offices, National ID as integrated service backbone.

---

## 1. Problem Statement

Nepali citizens face significant barriers accessing government services:

- **Lack of clear information** about required documents for services like passports, citizenship, land registration
- **Confusion about which office to visit** and their locations/hours
- **No visibility into processing times**, leading to multiple wasted trips
- **Language barriers** for those more comfortable in Nepali than English
- **Middlemen (dalals)** exploiting information gaps to charge fees for basic guidance

SarkariAI solves this by providing an AI-powered chatbot that instantly answers any question about Nepali government services — in both Nepali and English.

---

## 2. Target Users

| User Segment | Pain Point | How SarkariAI Helps |
|---|---|---|
| Average citizen | Doesn't know what documents to bring | Lists exact documents needed |
| Rural residents | Long travel to wrong offices | Tells which office to visit |
| First-time applicants | Overwhelmed by bureaucracy | Step-by-step guidance |
| NRNs (Non-Resident Nepalis) | Unfamiliar with current processes | Up-to-date service info |
| Senior citizens | Difficulty navigating systems | Simple chat interface |

---

## 3. Core Features

### MVP (Hackathon Scope)

1. **Service Information Chatbot**
   - Ask about any government service (passport, citizenship, land registration, etc.)
   - Get exact list of required documents
   - Know which office to visit and its location
   - Learn current estimated processing times

2. **Bilingual Support**
   - Full Nepali (नेपाली) language support
   - English language support
   - Auto-detect user's preferred language

3. **Web Chat Interface**
   - Clean, mobile-friendly chat UI
   - Quick-reply buttons for common services
   - Message history within session

4. **Knowledge Base**
   - Comprehensive Nepali government service data
   - Office locations and contact information
   - Fee structures and processing timelines

### Future Enhancements

- WhatsApp Business API integration
- Viber bot (popular in Nepal)
- Document checklist generator (downloadable PDF)
- Appointment booking integration
- Real-time queue status from offices
- National ID integration backbone
- Voice input/output for accessibility

---

## 4. Technical Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Web Chat UI   │────▶│  Next.js API      │────▶│  LLM (Claude)   │
│  (React/Next.js)│◀────│  Routes           │◀────│  API            │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                              │
                              ▼
                        ┌──────────────────┐
                        │  Knowledge Base   │
                        │  (JSON/Markdown)  │
                        │  - Services data  │
                        │  - Office info    │
                        │  - Fee schedules  │
                        └──────────────────┘
```

### Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| Frontend | Next.js + React + Tailwind CSS | Fast development, SSR, mobile-friendly |
| Backend API | Next.js API Routes | Serverless, easy deployment |
| AI/LLM | Claude API (Anthropic) | Best reasoning, handles Nepali well |
| Data Store | JSON knowledge base | Simple, version-controlled, no DB needed |
| Deployment | Vercel | Free tier, instant deploys |

---

## 5. Development Stages

### Stage 1: Data Collection & Knowledge Base (2 hours)

**Goal:** Build a comprehensive JSON knowledge base of Nepali government services.

**Steps:**
1. Research and document top government services:
   - Passport (new, renewal, lost)
   - Citizenship certificate
   - Land registration / Lalpurja
   - Driving license
   - PAN/Tax registration
   - Company registration
   - Marriage registration
   - Birth/Death certificate
   - Voter ID
   - National ID

2. For each service, document:
   - Required documents
   - Eligible applicants
   - Office to visit (with address)
   - Fees
   - Processing time
   - Steps/procedure
   - Tips and common mistakes

3. Structure data in JSON format for RAG retrieval.

### Stage 2: Backend API & RAG Pipeline (2 hours)

**Goal:** Create API endpoints that combine knowledge base data with LLM for intelligent responses.

**Steps:**
1. Set up Next.js project with TypeScript
2. Create knowledge base loader utility
3. Implement RAG pipeline:
   - Parse user query
   - Search knowledge base for relevant services
   - Construct prompt with context + user question
   - Send to Claude API
   - Return formatted response
4. Add language detection (Nepali vs English)
5. Create API endpoint: `POST /api/chat`

### Stage 3: Web Chat UI (2 hours)

**Goal:** Build a beautiful, mobile-first chat interface.

**Steps:**
1. Design chat UI with Tailwind CSS
2. Implement message components (user/bot messages)
3. Add quick-reply buttons for popular services
4. Implement language toggle (Nepali/English)
5. Add typing indicator and loading states
6. Make fully responsive for mobile demo

### Stage 4: Polish & Demo Prep (1 hour)

**Goal:** Make the demo memorable and judge-friendly.

**Steps:**
1. Add example conversations as starters
2. Test with Nepali language queries
3. Optimize response speed
4. Add error handling and fallback responses
5. Prepare demo script for judges

---

## 6. Government Services Data Sources

| Service | Primary Source |
|---|---|
| Passport | Department of Passports (nepalpassport.gov.np) |
| Citizenship | District Administration Office |
| Land Registration | Department of Land Management |
| Driving License | Department of Transport Management |
| PAN Registration | Inland Revenue Department |
| Company Registration | Office of Company Registrar |
| Vital Registration | Local Municipality Offices |

---

## 7. Key Design Decisions

1. **JSON over Database:** For hackathon speed, use structured JSON files instead of a database. Easy to update and version control.

2. **RAG over Fine-tuning:** Use Retrieval-Augmented Generation to keep responses accurate and grounded in real data rather than hallucinated information.

3. **Web-first, WhatsApp later:** Start with a web interface for faster development and easier demo. WhatsApp integration can be added post-hackathon.

4. **Bilingual from Day 1:** Supporting Nepali is a core differentiator. The LLM handles translation, and the UI supports Devanagari script.

5. **Mobile-first Design:** Most Nepali users access the internet via mobile phones. The UI must be optimized for small screens.

---

## 8. Success Metrics

| Metric | Target |
|---|---|
| Services covered | 10+ government services |
| Response accuracy | 90%+ correct information |
| Response time | < 5 seconds |
| Language support | Nepali + English |
| Mobile usability | Fully responsive |
| Demo wow-factor | Live demo on judge's phone |

---

## 9. Risk Mitigation

| Risk | Mitigation |
|---|---|
| API rate limits | Implement caching for common queries |
| Inaccurate data | Cross-reference multiple sources, add disclaimers |
| Nepali language issues | Test extensively with native speakers |
| LLM hallucination | Strong system prompts + RAG grounding |
| Demo failure | Pre-cached responses for key demo queries |

---

## 10. File Structure

```
sarkari-ai/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
├── postcss.config.mjs
├── public/
│   └── nepal-flag.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with fonts
│   │   ├── page.tsx            # Main chat page
│   │   ├── globals.css         # Global styles
│   │   └── api/
│   │       └── chat/
│   │           └── route.ts    # Chat API endpoint
│   ├── components/
│   │   ├── ChatWindow.tsx      # Main chat container
│   │   ├── MessageBubble.tsx   # Chat message component
│   │   ├── ChatInput.tsx       # Message input area
│   │   ├── QuickReplies.tsx    # Quick-reply buttons
│   │   └── LanguageToggle.tsx  # Nepali/English switch
│   ├── data/
│   │   └── government-services.json  # Knowledge base
│   ├── lib/
│   │   ├── rag.ts              # RAG pipeline
│   │   ├── llm.ts              # LLM API client
│   │   └── language.ts         # Language detection
│   └── types/
│       └── index.ts            # TypeScript types
└── README.md
```
