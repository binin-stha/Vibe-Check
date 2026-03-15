# 🚀 How to Create the `sarkariAI` GitHub Repository

> This guide explains how to create a separate `sarkariAI` repository on your GitHub account with the SarkariAI project.

## Option 1: Automated (Recommended) — Using the Setup Script

### Prerequisites
1. Install [GitHub CLI](https://cli.github.com/) (`gh`)
2. Authenticate: `gh auth login`

### Steps

```bash
# 1. Navigate to the Vibe-Check repository root
cd /path/to/Vibe-Check

# 2. Make the script executable (if not already)
chmod +x setup-sarkari-repo.sh

# 3. Run the setup script
./setup-sarkari-repo.sh
```

The script will:
- ✅ Copy all SarkariAI files to a clean directory
- ✅ Create a new public GitHub repository named `sarkariAI`
- ✅ Push all the code with an initial commit
- ✅ Clean up temporary files

---

## Option 2: Manual — Step by Step

### Step 1: Create the Repository on GitHub

Go to [github.com/new](https://github.com/new) and:
- **Repository name:** `sarkariAI`
- **Description:** `🏛️ SarkariAI — AI Public Service Assistant for Nepal`
- **Visibility:** Public
- **DO NOT** initialize with README, .gitignore, or license
- Click **Create repository**

### Step 2: Copy Files and Push

```bash
# Create a temporary directory
mkdir /tmp/sarkariAI
cd /tmp/sarkariAI

# Copy the project files from Vibe-Check
cp -r /path/to/Vibe-Check/sarkari-ai/* .
cp /path/to/Vibe-Check/sarkari-ai/.gitignore .
cp /path/to/Vibe-Check/SARKARI_AI_PLAN.md ./PROJECT_PLAN.md

# Initialize git and push
git init
git add .
git commit -m "Initial commit: SarkariAI - AI Public Service Assistant"
git branch -M main
git remote add origin https://github.com/binin-stha/sarkariAI.git
git push -u origin main
```

### Step 3: Verify

Visit `https://github.com/binin-stha/sarkariAI` to see your new repository!

---

## After Creating the Repository

```bash
# Clone the new repository
git clone https://github.com/binin-stha/sarkariAI.git
cd sarkariAI

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Optional: Add AI API Key

Create a `.env.local` file:
```env
ANTHROPIC_API_KEY=your_api_key_here
```

> The app works without an API key using the built-in knowledge base. The API key enables more conversational AI responses via Claude.

---

## What's Included

| Directory/File | Description |
|---|---|
| `src/app/` | Next.js app router pages and API |
| `src/components/` | React UI components (chat, input, etc.) |
| `src/data/` | Government services knowledge base |
| `src/lib/` | Core logic (RAG, LLM, language detection) |
| `src/types/` | TypeScript type definitions |
| `public/` | Static assets |
| `README.md` | Project documentation |
| `PROJECT_PLAN.md` | Detailed project plan |
