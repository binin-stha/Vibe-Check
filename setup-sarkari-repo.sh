#!/bin/bash
# =============================================================================
# SarkariAI Repository Setup Script
# =============================================================================
# This script creates a new GitHub repository called "sarkariAI" and pushes
# the SarkariAI project to it.
#
# Prerequisites:
#   - GitHub CLI (gh) installed and authenticated: https://cli.github.com/
#   - Git installed
#   - Run this script from the Vibe-Check repository root directory
#
# Usage:
#   chmod +x setup-sarkari-repo.sh
#   ./setup-sarkari-repo.sh
# =============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== SarkariAI Repository Setup ===${NC}"
echo ""

# Check prerequisites
echo -e "${YELLOW}Checking prerequisites...${NC}"

if ! command -v gh &> /dev/null; then
    echo -e "${RED}Error: GitHub CLI (gh) is not installed.${NC}"
    echo "Install it from: https://cli.github.com/"
    echo "Then run: gh auth login"
    exit 1
fi

if ! command -v git &> /dev/null; then
    echo -e "${RED}Error: Git is not installed.${NC}"
    exit 1
fi

if ! gh auth status &> /dev/null; then
    echo -e "${RED}Error: GitHub CLI is not authenticated.${NC}"
    echo "Run: gh auth login"
    exit 1
fi

# Check that sarkari-ai directory exists
if [ ! -d "sarkari-ai" ]; then
    echo -e "${RED}Error: sarkari-ai directory not found.${NC}"
    echo "Please run this script from the Vibe-Check repository root directory."
    exit 1
fi

echo -e "${GREEN}All prerequisites met!${NC}"
echo ""

# Get GitHub username
GH_USER=$(gh api user --jq '.login')
echo -e "${BLUE}GitHub user: ${GH_USER}${NC}"

# Create a temporary directory for the new repo
TEMP_DIR=$(mktemp -d)
echo -e "${YELLOW}Working in temporary directory: ${TEMP_DIR}${NC}"

# Copy SarkariAI files to temp directory
echo -e "${YELLOW}Copying SarkariAI project files...${NC}"
cp -r sarkari-ai/* "${TEMP_DIR}/"
cp -r sarkari-ai/.gitignore "${TEMP_DIR}/" 2>/dev/null || true

# Also copy the project plan if it exists at root level
if [ -f "SARKARI_AI_PLAN.md" ]; then
    cp SARKARI_AI_PLAN.md "${TEMP_DIR}/PROJECT_PLAN.md"
    echo -e "${GREEN}  Copied PROJECT_PLAN.md${NC}"
fi

# Initialize git repo in temp directory
cd "${TEMP_DIR}"
echo -e "${YELLOW}Initializing new git repository...${NC}"
git init
git add .
git commit -m "Initial commit: SarkariAI - AI Public Service Assistant for Nepal

Features:
- Bilingual chatbot (Nepali/English) for Nepal government services
- RAG pipeline with comprehensive knowledge base
- 10+ government services covered (passport, citizenship, driving license, etc.)
- Mobile-first responsive chat interface
- Claude API integration with local fallback
- Built with Next.js 16, TypeScript, and Tailwind CSS 4"

# Create the GitHub repository
echo ""
echo -e "${YELLOW}Creating GitHub repository: sarkariAI...${NC}"
gh repo create sarkariAI \
    --public \
    --description "🏛️ SarkariAI — AI Public Service Assistant for Nepal. Bilingual chatbot helping citizens navigate government services." \
    --source . \
    --push

echo ""
echo -e "${GREEN}================================================${NC}"
echo -e "${GREEN}  ✅ Repository created successfully!${NC}"
echo -e "${GREEN}================================================${NC}"
echo ""
echo -e "${BLUE}Repository URL: https://github.com/${GH_USER}/sarkariAI${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "  1. Visit https://github.com/${GH_USER}/sarkariAI"
echo "  2. Clone the new repo: git clone https://github.com/${GH_USER}/sarkariAI.git"
echo "  3. Install dependencies: cd sarkariAI && npm install"
echo "  4. Start development: npm run dev"
echo "  5. (Optional) Add ANTHROPIC_API_KEY to .env.local for AI responses"
echo ""

# Cleanup
cd -
rm -rf "${TEMP_DIR}"
echo -e "${GREEN}Temporary files cleaned up.${NC}"
