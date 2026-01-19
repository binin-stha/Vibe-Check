# Build & Deployment Guide - Vibe Check Extension

## 📦 Complete Build Instructions

### Prerequisites

```bash
# Check Node.js version (required: 14+)
node --version    # Should output v14.0.0 or higher
npm --version     # Should output 6.0.0 or higher

# Install VS Code CLI (optional but recommended)
code --version    # Check if VS Code CLI is available
```

### Initial Setup

```bash
# 1. Clone or navigate to project
cd "/Users/bininshrestha/Desktop/vibe check"

# 2. Install all dependencies
npm install

# Expected output:
# added 200+ packages
# 2 vulnerabilities (these are low-severity and safe to ignore)
```

### Compilation Steps

**Option A: Single Build**
```bash
npm run compile
# Output: webpack 5.104.1 compiled successfully in ~400ms
# Generates: dist/extension.js (36.2 KiB)
```

**Option B: Watch Mode (Development)**
```bash
npm run watch
# Watches for file changes and auto-recompiles
# Press Ctrl+C to stop watching
```

**Option C: Production Optimized**
```bash
npm run package
# Creates minified production bundle
# Best for marketplace submission
```

### Directory After Build

```
vibe-check/
├── src/                    # TypeScript source (9 files, ~1,700 LOC)
├── dist/
│   ├── extension.js       # ✅ Compiled extension (36.2 KiB)
│   └── extension.js.map   # Source map for debugging
├── node_modules/          # Dependencies (200+ packages)
├── package.json           # Project metadata
├── webpack.config.js      # Webpack bundler config
└── tsconfig.json          # TypeScript compiler config
```

## 🧪 Testing & Launching

### Launch in VS Code (Easiest)

1. **Open Project in VS Code:**
   ```bash
   code "/Users/bininshrestha/Desktop/vibe check"
   ```

2. **Start Extension Development Host:**
   - Press `F5` key
   - A new VS Code window opens with the extension loaded
   - Title shows: "Extension Development Host"

3. **Test Features:**
   - Click Vibe Check icon (😊) in activity bar
   - Try commands: `Cmd+Shift+P` → type "vibe"
   - You'll see all available commands

### Quick Feature Test Checklist

```
□ Stress meter appears in status bar (bottom)
□ Clicking "Take Vibe Break" shows full-screen overlay
□ Lo-Fi Player button works (opens YouTube)
□ Settings panel shows sliders that save values
□ Reset Stress works
□ AI Mentor sidebar loads (might show demo if no API key)
□ Typing lots of backspaces increases stress meter
□ At 100% stress, Vibe Break triggers automatically
```

### Reload Extension During Development

After making changes:
```
In Extension Development Host:
1. Press Cmd+Shift+P
2. Type: "Developer: Reload Window"
3. Extension reloads with your changes
```

Or simply close and reopen (F5 again).

## 🚀 Packaging for Distribution

### Create VSIX Package

```bash
# Install VS Code Extension Package Manager (if not installed)
npm install -g @vscode/vsce

# Create the package
vsce package

# Output:
# vibe-check-0.0.2.vsix (approximately 50-100 KiB)
```

### VSIX Installation Options

**For Local Testing:**
```bash
code --install-extension ./vibe-check-0.0.2.vsix
```

**Manual Installation:**
1. Download `.vsix` file
2. In VS Code: Extensions panel
3. Click "..." menu → "Install from VSIX"
4. Select the downloaded file

### Publish to Marketplace

```bash
# Get Personal Access Token from dev.azure.com
# Then:
vsce publish

# Or publish specific version:
vsce publish 0.0.3
```

## 🔧 Build Troubleshooting

### "webpack command not found"

**Solution:**
```bash
npm install
npm run compile
```

### "TypeScript errors after editing"

**Solution:**
```bash
# Clear build cache
rm -rf dist/ node_modules/.cache

# Rebuild
npm run compile
```

### "Module not found" errors

**Solution:**
```bash
# Reinstall dependencies
rm package-lock.json
npm install
npm run compile
```

### Port conflicts (if using dev server)

**Solution:**
```bash
# Kill process on port 8080 (macOS/Linux)
lsof -ti:8080 | xargs kill -9

# Or use different port:
PORT=8081 npm run compile
```

## 📊 Build Artifacts

### JavaScript Bundle Analysis

```bash
# Install webpack-bundle-analyzer
npm install --save-dev webpack-bundle-analyzer

# View bundle size breakdown
npm run analyze

# Output: Opens interactive visualization in browser
```

### Before & After Optimization

**Current Bundle:**
- `extension.js`: 36.2 KiB (minified)
- `extension.js.map`: 2.3 KiB (source map)

**Potential optimizations (future):**
- Tree-shaking unused imports: -5-10%
- Code splitting: -20%  if separating webviews
- Lazy loading AI models: -50% if optional

## 🐳 Docker Deployment (Optional)

For CI/CD pipelines:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run compile

CMD ["npm", "run", "package"]
```

Build & run:
```bash
docker build -t vibe-check:latest .
docker run --rm -v $(pwd):/app vibe-check:latest
```

## 📋 Pre-Release Checklist

Before publishing:

```
□ All tests passing (npm run test)
□ No TypeScript errors (npm run lint)
□ No security vulnerabilities (npm audit)
□ README.md up to date
□ CHANGELOG.md updated
□ Version bumped in package.json
□ Compiled successfully (npm run compile)
□ VSIX created (vsce package)
□ Tested in VS Code 1.108.1+
□ No breaking changes documented
□ Git tags created (git tag v0.0.2)
```

## 🔐 Security Considerations

### API Key Management

**Never commit API keys!**

```bash
# Secure approach:
1. Create .env.local (not in git)
2. Add to .gitignore
3. Load from environment variables:
   process.env.VIBE_CHECK_GEMINI_KEY
```

### Dependency Auditing

```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Audit with detailed report
npm audit --audit-level=moderate
```

## 📈 Performance Optimization

### Measure Build Time

```bash
# Detailed timing information
npm run compile -- --profile

# Profile memory usage
node --max-old-space-size=4096 $(npm bin)/webpack
```

### Lazy Load WebViews

```typescript
// Instead of:
managementPanel = new ManagementPanel(context.extensionUri);

// Do:
let managementPanel: ManagementPanel | undefined;
// Create only when needed
```

## 🔄 Continuous Integration

### GitHub Actions Workflow

```yaml
name: Build & Test

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run lint
      - run: npm run compile
      - run: npm run test
```

## 📚 Additional Resources

- [VS Code Extension Build Guide](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
- [Webpack Documentation](https://webpack.js.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://nodejs.org/en/docs/guides/nodejs-performance-monitoring/)

---

**Quick Build Reference:**
```bash
npm install          # Install dependencies
npm run compile      # One-time build
npm run watch        # Auto-rebuild on changes
npm run package      # Production bundle
F5                   # Launch in VS Code
```

**Expected compile time: 400-500ms**  
**Bundle size: 36.2 KiB**
