# 🏛️ SarkariAI — AI Public Service Assistant for Nepal

> **"Online, Not Queue"** — End middlemen in government offices

SarkariAI is an AI-powered chatbot that helps Nepali citizens navigate government services by providing accurate information about required documents, office locations, fees, and processing times — in both **Nepali** and **English**.

## ✨ Features

- 💬 **Intelligent Chat Interface** — Ask questions in natural language about any government service
- 🇳🇵 **Bilingual Support** — Full Nepali (नेपाली) and English language support
- 📋 **Document Checklists** — Know exactly which documents to bring
- 🏢 **Office Information** — Find the right office with address and contact details
- ⏱️ **Processing Times** — Know how long each service takes
- 💰 **Fee Information** — Understand costs before visiting
- 📝 **Step-by-step Guides** — Follow clear procedures
- 💡 **Pro Tips** — Save time with insider tips
- 📱 **Mobile-first Design** — Works great on phones

## 🏛️ Supported Government Services

| Service | Description |
|---------|-------------|
| 🛂 Passport | New passport & renewal |
| 🪪 Citizenship | Citizenship by descent |
| 🚗 Driving License | New license application |
| 🏠 Land Registration | Lalpurja & property transfer |
| 💰 PAN Registration | Tax account number |
| 🏢 Company Registration | Business/company setup |
| 💑 Marriage Registration | Marriage certificate |
| 👶 Birth Certificate | Birth registration |
| 🗳️ Voter ID | Election voter card |
| 🆔 National ID | National identity card |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- (Optional) Anthropic API key for enhanced AI responses

### Installation

```bash
cd sarkari-ai
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Environment Variables (Optional)

Create a `.env.local` file for enhanced AI responses:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

> **Note:** The app works without an API key using a built-in knowledge base for responses. The API key enables more natural, conversational AI responses via Claude.

## 🏗️ Architecture

```
sarkari-ai/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main chat page
│   │   └── api/chat/
│   │       └── route.ts        # Chat API endpoint
│   ├── components/
│   │   ├── ChatWindow.tsx      # Main chat container
│   │   ├── MessageBubble.tsx   # Chat message component
│   │   ├── ChatInput.tsx       # Message input area
│   │   ├── QuickReplies.tsx    # Quick-reply buttons
│   │   └── LanguageToggle.tsx  # Language switcher
│   ├── data/
│   │   └── government-services.json  # Knowledge base
│   ├── lib/
│   │   ├── rag.ts              # RAG pipeline (search & context)
│   │   ├── llm.ts              # LLM client & response generation
│   │   └── language.ts         # Language detection
│   └── types/
│       └── index.ts            # TypeScript types
```

### How It Works

1. **User sends a query** (in English or Nepali)
2. **Language detection** identifies the language
3. **RAG pipeline** searches the knowledge base for relevant services
4. **Response generation** creates a helpful answer using:
   - Claude API (if API key is configured) for natural language responses
   - Built-in knowledge base formatting (fallback) for structured responses
5. **Response displayed** in the chat with formatted markdown

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **AI:** Claude API (Anthropic) with local fallback
- **Data:** JSON knowledge base (RAG)

## 📱 Demo

The chatbot is designed to be demo-friendly:

1. Open on any phone browser
2. Toggle between English and Nepali
3. Tap quick-reply buttons or type questions
4. Get instant, accurate responses about any government service

## 🤝 Contributing

1. Add new government services to `src/data/government-services.json`
2. Improve language detection in `src/lib/language.ts`
3. Enhance the RAG search in `src/lib/rag.ts`
4. Add new UI features in `src/components/`

## 📄 License

MIT
