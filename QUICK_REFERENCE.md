# Vibe Check - Developer Quick Reference

## 🚀 Quick Start (30 seconds)

```bash
cd "/Users/bininshrestha/Desktop/vibe check"
npm install
npm run compile
# ✅ Done - ready to launch
```

## 🎮 Launch (Any Time)

| Method | Command |
|--------|---------|
| VS Code GUI | Press `F5` |
| Terminal | `code "/Users/bininshrestha/Desktop/vibe check"` then `F5` |
| Direct Launch | Open VS Code, project folder loads automatically |

## 📝 Development Loop

```bash
# Terminal 1: Watch for changes
npm run watch

# Terminal 2: In VS Code press F5
# File changes auto-rebuild (400ms)
# F9 to reload extension in dev host
```

## 🔧 Build Commands

```bash
npm run compile      # Build once
npm run watch        # Auto-rebuild on save
npm run package      # Create VSIX for distribution
npm run lint         # Check code quality
npm run test         # Run tests (if available)
```

## 🧪 Test Checklist

After launching (F5):

```
□ Click 😊 in activity bar           # Sidebar opens
□ Type "vibe" + Enter               # Commands appear
□ Click "Take Vibe Break"           # Overlay shows
□ Open Management Panel             # Settings tabs appear
□ Adjust a slider                   # Value updates
□ Type + backspace many times       # Stress increases
□ Reach 100% stress                 # Vibe Break auto-triggers
```

## 📂 File Structure

```
src/
  extension.ts                 ← Main entry point
  frustrationTracker.ts        ← Stress calculation
  syntaxErrorMonitor.ts        ← Error detection
  lofiController.ts            ← YouTube player
  aiMentor.ts                  ← AI advice
  managementPanel.ts           ← Settings UI
  settingsManager.ts           ← Config controls
  vibeBreak.ts                 ← Break overlay
  facialExpressionDetector.ts  ← Expression API

dist/
  extension.js                 ← Compiled bundle (36.2 KiB)
  extension.js.map             ← Source map

docs/
  README.md                    ← Quick start
  README_COMPLETE.md           ← Full guide
  BUILD_GUIDE.md               ← Build steps
  API_REFERENCE.md             ← API docs
  PROJECT_SUMMARY.md           ← Architecture
  DEPLOYMENT_STATUS.md         ← Status report
```

## 💾 Key Concepts

### Stress Calculation

```
Total Stress = (Backspace × 0.40) + (Syntax × 0.30) + (Facial × 0.30)

Decay: Every 5 seconds → stress *= (1 - decayRate)
Trigger: At 100% → Auto Vibe Break
```

### Event Pattern

All modules emit events:

```typescript
// Listen to stress changes
frustrationTracker.onStressChange(event => {
  console.log(`Stress: ${event.value}%`);
});

// Fire events
emitter.fire({ value: 50, component: 'backspace' });
```

### Settings Storage

```typescript
// Save setting
context.globalState.update('vibecheck.stressLevel', 75);

// Load setting
const stress = context.globalState.get('vibecheck.stressLevel');
```

## 🐛 Debug Tips

### In Debug Console (F5 → Debug Tab)

```typescript
// Check stress level
await vscode.commands.executeCommand('vibecheck.resetStress')

// Check settings
vscode.workspace.getConfiguration('vibecheck').get('backspaceThreshold')

// Manually trigger commands
vscode.commands.executeCommand('vibecheck.openVibeBreak')
```

### View Logs

```bash
# In extension dev host:
View → Output → Choose "Vibe Check" from dropdown
```

### Reload Extension

```
Cmd+Shift+P → "Developer: Reload Window"
```

## 📋 Configuration Values

```typescript
// Default settings (in settings.json)
"vibecheck.backspaceThreshold": 10,        // 5-20
"vibecheck.windowSize": 20,                // seconds, 5-30
"vibecheck.decayRate": 2,                  // %, 1-5
"vibecheck.errorThreshold": 3,             // 1-5
"vibecheck.errorSensitivity": 5,           // 1-10
"vibecheck.facialSensitivity": 5,          // 1-10
"vibecheck.breakDuration": 60,             // seconds, 5-60
"vibecheck.autoTriggerAt": 100,            // %, 80-100
"vibecheck.lofiAutoPlay": false,           // boolean
"vibecheck.lofiVolume": 50,                // %, 0-100
```

## 🔗 Important Files Quick Links

| File | Purpose | Size |
|------|---------|------|
| `src/extension.ts` | Main orchestrator | 118 LOC |
| `src/frustrationTracker.ts` | Stress engine | 128 LOC |
| `webpack.config.js` | Build config | 30 LOC |
| `package.json` | Dependencies | 80 LOC |
| `tsconfig.json` | TypeScript config | 25 LOC |

## 🎯 Common Tasks

### Add a New Command

```typescript
// In extension.ts
context.subscriptions.push(
  vscode.commands.registerCommand('vibecheck.myCommand', () => {
    vscode.window.showInformationMessage('Hello!');
  })
);

// In package.json
"commands": [{
  "command": "vibecheck.myCommand",
  "title": "My Command"
}]
```

### Add a New Setting Slider

```typescript
// In managementPanel.ts
createSlider('errorThreshold', 1, 5, 3)

// Auto-synced with settings via onSettingsChange
```

### Create a WebView Panel

```typescript
const panel = vscode.window.createWebviewPanel(
  'vibecheck.panel',
  'Panel Title',
  vscode.ViewColumn.Beside,
  { enableScripts: true }
);

panel.webview.html = getHtmlContent();
```

## 🚀 Deployment

### Create VSIX Package

```bash
vsce package
# Output: vibe-check-0.0.2.vsix (~50-100 KiB)
```

### Install Locally

```bash
code --install-extension ./vibe-check-0.0.2.vsix
```

### Publish to Marketplace

```bash
vsce publish 0.0.2
```

## 📊 Performance

| Operation | Time |
|-----------|------|
| Compile | 462ms |
| Rebuild (watch) | 400-500ms |
| Startup | <100ms |
| Backspace detect | <1ms |
| Stress update | <2ms |

## ❌ Troubleshooting

| Problem | Fix |
|---------|-----|
| Build fails | `npm install && npm run compile` |
| Extension not loading | Press `F5` again |
| Settings don't save | Clear cache: `rm ~/.vscode/state.vscode.db` |
| High memory | Close WebView panels |
| Slow performance | Disable watch mode |

## 🔗 External Resources

- [VS Code API](https://code.visualstudio.com/api)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Webpack Guide](https://webpack.js.org/)
- [Gemini API](https://ai.google.dev/)

## 📞 Documentation Files

```
Quick Ref (this file)       ← You are here
README.md                   ← 5-min intro
README_COMPLETE.md          ← Full guide (450 lines)
BUILD_GUIDE.md              ← Build details
API_REFERENCE.md            ← API documentation
PROJECT_SUMMARY.md          ← Architecture
DEPLOYMENT_STATUS.md        ← Status report
```

## ✅ Pre-Commit Checklist

```bash
npm run compile      # ✅ Compiles
npm run lint         # ✅ No errors
npm audit            # ✅ No vulnerabilities
git status           # ✅ No secrets in staging
```

## 🎓 Learning Path

1. **Start:** Read `README.md` (5 min)
2. **Deep dive:** Study `README_COMPLETE.md` (20 min)
3. **Code:** Review `src/extension.ts` (10 min)
4. **API:** Check `API_REFERENCE.md` (15 min)
5. **Build:** Follow `BUILD_GUIDE.md` (10 min)
6. **Deploy:** Use `DEPLOYMENT_STATUS.md` (5 min)

---

**Vibe Check Extension** | v0.0.2 | Quick Reference  
Always keep terminal open in workspace root: `/Users/bininshrestha/Desktop/vibe check`
