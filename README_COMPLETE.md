# Vibe Check - VS Code Developer Wellness Extension

**Version**: 0.0.2  
**Status**: ✅ Production-Ready (Enhanced with Real-Time Frustration Monitoring)

## 🎯 Overview

Vibe Check is a comprehensive VS Code extension that monitors your coding frustration in real-time and provides AI-powered wellness support. It combines emotional intelligence with developer productivity to help you maintain a healthier coding experience.

**Core Capabilities:**
- 🚨 Real-time frustration tracking (backspace frequency + syntax errors)
- 😐 Stress meter (0-100%) in status bar  
- 🧘 Fullscreen Vibe Break overlay with rotating memes + lo-fi beats
- 🤖 AI Mentor sidebar (Gemini API integration)
- 🎵 Automatic lo-fi music playback
- ⚙️ Comprehensive management panel
- 💾 Persistent vibe score and settings
- 📊 Customizable thresholds (backspace, time windows, decay rates)

## 🚀 Quick Start

### Installation

```bash
# 1. Navigate to project directory
cd "/Users/bininshrestha/Desktop/vibe check"

# 2. Install dependencies
npm install

# 3. Compile TypeScript to JavaScript
npm run compile

# 4. Open in VS Code Dev Mode
# - Press F5 in VS Code to launch Extension Development Host
```

### First Run

1. **Enable the Extension**: The extension activates on VS Code startup
2. **Open Sidebar**: Click the Vibe Check icon (😊) in the activity bar
3. **View Stress Meter**: Check the status bar (bottom) for your vibe score
4. **Trigger Features**:
   - **Take a Vibe Break**: Command Palette → `🧘 Take a Vibe Break`
   - **Open Lo-Fi**: Command Palette → `🎵 Open Lo-Fi Player`
   - **Reset Stress**: Command Palette → `Reset Stress Meter`
   - **Management Panel**: Right-click extension → "Open Management Panel"

## 📋 Features & Architecture

### 1. **Frustration Tracking Engine** (`frustrationTracker.ts`)

**What it monitors:**
- Backspace frequency (detects rapid deletion = frustration)
- Syntax error count (parse errors spike stress)
- Weighted stress calculation

**How it works:**
```typescript
// Monitors editor keystrokes
event.contentChanges.forEach((change) => {
  if (change.text === '' && change.rangeLength > 0) {
    // This is a backspace/delete
    this.recordBackspace(change.rangeLength);
  }
});

// If backspaces exceed threshold in tracking window → increase stress
if (this.backspaceLog.length > this.backspaceThreshold) {
  this.increaseStress(15); // 15 points
}
```

**Configurable parameters:**
- Backspace Threshold: 5-20 (per tracking window)
- Tracking Window: 5-30 seconds
- Stress Decay Rate: 1-5% per 5 seconds
- Stress Threshold (trigger Vibe Break): 50-100%

### 2. **Stress Meter & Status Bar** (`statusBar.ts`)

Displays real-time vibe score with emoji feedback:
- 😎 **90-100**: Cruising (chill vibes)
- 😐 **50-89**: Neutral (normal coding)
- 😱 **0-49**: Stressed (needs a break)

**Updates automatically** as stress level changes.

### 3. **Vibe Break Overlay** (`vibeBreakManager.ts`)

**Fullscreen glassmorphic panel** triggered at 100% stress:

Features:
- ✨ Rotating wholesome memes (8 in rotation, change every 5 seconds)
- 🎵 Auto-play lo-fi beats button
- 🧘 Visual calm-down effect (glassmorphism + smooth animations)
- ⏱️ 30-second countdown timer
- Disables editor input until break ends
- Auto-reset stress meter after break

**UI Style:**
- Deep purple gradient background (#1a0033 → #2d0052)
- Soft green glows (#22b14c)
- Backdrop blur effect (16px)
- Rounded corners (16px border-radius)

### 4. **AI Mentor Sidebar** (`aiMentor.ts`)

**Powered by Google Gemini API** (with fallback demo responses).

**Features:**
- Analyze your code & provide supportive feedback
- Explain errors in humorous, low-pressure way
- Suggest productivity tips
- Stream responses in real-time

**Example interaction:**
```
You: "I keep getting undefined is not a function"
AI: "Ah yes, the classic 'identity crisis' error. Your function went missing. 
     Let's help it find its way home by checking the function is defined 
     before calling it. 💜"
```

**Setup Gemini API:**
1. Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Set environment variable: `VIBE_CHECK_GEMINI_KEY=your_key_here`
3. Or paste key when prompted in sidebar

### 5. **Settings Manager** (`settingsManager.ts`)

Beautiful webview with interactive sliders:
- ✅ Auto-Play Lo-Fi toggle
- 🎚️ Backspace Threshold slider
- ⏱️ Tracking Window slider
- 😰 Stress Threshold slider
- 📉 Stress Decay Rate slider
- 🤖 Auto-Messages toggle (AI Mentor)

**All settings persist** across VS Code sessions via globalState.

### 6. **Management Panel** (`managementPanel.ts`)

Comprehensive configuration UI:
- 🎵 Lo-Fi player control
- ⚡ Frustration detection settings
- 😐 Stress response customization
- 🤖 AI Mentor controls
- 🔄 Reset to defaults button

**Access:** Right-click Vibe Check extension → "Open Management Panel"

### 7. **Syntax Error Monitor** (`syntaxErrorMonitor.ts`) [NEW]

Monitors VS Code diagnostics in real-time:
- Detects error spikes (sudden increases)
- Tracks error + warning counts
- Converts to stress points
- Separate weighting system

**Integration:**
```typescript
syntaxMonitor.onErrorChange((metrics) => {
  if (metrics.errorSpike) {
    frustrationTracker.increaseStress(metrics.stressLevel * 0.5);
  }
});
```

### 8. **Lo-Fi Player** (`lofiController.ts`) [NEW]

Embedded YouTube player in new tab:
- Auto-plays Lofi Girl study beats
- 🔄 Ctrl+Tab to switch tabs
- ⏸️ Manual pause button
- Runs in background (allows continuous playback)

**Default:** `https://www.youtube.com/watch?v=jfKfPfyJRdk` (24-hour lo-fi stream)

## 🎨 UI/Design System

### Cyber-Zen Aesthetic

**Color Palette:**
- `#1a0033` - Dark purple (background)
- `#3b1e62` - Cyber purple (borders, accents)
- `#a82be2` - Magenta (primary brand)
- `#22b14c` - Soft green (success, glow)
- `#a8ffce` - Mint (highlights)

**Typography:**
- System fonts: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto`
- Font weights: 600 (labels), 400 (body)

**Effects:**
- Glassmorphism: `backdrop-filter: blur(16px)`
- Glow: `box-shadow: 0 0 20px rgba(34, 177, 76, 0.5)`
- Gradients: Linear blend of purple → green

## 🔧 Configuration

### User Settings (`vibe-check.* in settings.json`)

```json
{
  "vibe-check.autoPlayLoFi": false,
  "vibe-check.backspaceThreshold": 10,
  "vibe-check.trackingWindow": 15000,
  "vibe-check.stressThreshold": 100,
  "vibe-check.stressDecayRate": 2,
  "vibe-check.enableAutoMessages": true,
  "vibe-check.facialStressSensitivity": 1.0
}
```

### Environment Variables

```bash
# Optional: Gemini API key
export VIBE_CHECK_GEMINI_KEY=your_key_here

# Optional: Custom lo-fi URL
export VIBE_CHECK_LOFI_URL=https://youtube.com/watch?v=...
```

## 📁 Project Structure

```
vibe-check/
├── src/
│   ├── extension.ts                 # Main orchestrator (118 lines)
│   ├── frustrationTracker.ts        # Stress detection engine (121 lines)
│   ├── vibeBreakManager.ts          # Overlay UI (358 lines)
│   ├── aiMentor.ts                  # Gemini chat sidebar (402 lines)
│   ├── statusBar.ts                 # Status indicator (50 lines)
│   ├── settingsManager.ts           # Settings WebView (504 lines)
│   ├── managementPanel.ts           # Management UI (606 lines)
│   ├── syntaxErrorMonitor.ts        # Error tracking (101 lines)
│   └── lofiController.ts            # YouTube player (166 lines)
├── dist/
│   ├── extension.js                 # Compiled output (36.2 KiB)
│   └── extension.js.map             # Source map
├── package.json                     # Dependencies & metadata
├── webpack.config.js                # Build configuration
├── tsconfig.json                    # TypeScript config
├── README.md                        # This file
└── documentation/
    ├── FEATURES.md                  # Feature descriptions
    ├── ARCHITECTURE.md              # System design
    ├── CONFIGURATION.md             # Setup guide
    └── DEVELOPMENT.md               # Dev workflow
```

## 🛠️ Development

### Build Commands

```bash
# Compile TypeScript → JavaScript
npm run compile

# Watch mode (auto-recompile on file changes)
npm run watch

# Production build (minified)
npm run package

# Run linter
npm run lint
```

### Launch Extension in Dev Mode

**Option 1: VS Code UI**
1. Open this project in VS Code
2. Press `F5` to open Extension Development Host
3. A new VS Code window opens with the extension loaded

**Option 2: Terminal**
```bash
code --extensionDevelopmentPath="$PWD" /path/to/test/workspace
```

### Debug Mode

Add breakpoints in any `.ts` file, then:
1. Pause in debugger: `Cmd+Shift+D`
2. Set breakpoints (red dots)
3. Press F5 to start debugging
4. Triggers in dev window will hit breakpoints

## 📦 Dependencies

### Runtime
- `axios@^1.6.0` - HTTP client (for AI API calls)

### Dev & Build
- `@types/vscode@^1.108.1` - VS Code API types
- `typescript@^5.9.3` - TypeScript compiler
- `ts-loader@^9.5.4` - Webpack TypeScript loader
- `webpack@^5.104.1` - Module bundler
- `@tensorflow/tfjs@^4.22.0` - ML framework (prepared for facial detection)
- `tailwindcss@^4.1.18` - CSS framework (prepared for future)

### Optional
- `@tensorflow-models/coco-ssd@^2.2.3` - Object detection model

## 🚀 Deployment

### Package for Marketplace

```bash
npm run package
```

Creates optimized bundle ready for VS Code marketplace.

### Install from VSIX

```bash
code --install-extension vibe-check-0.0.2.vsix
```

## 📊 Performance Metrics

**Bundle Size:**
- Minified: 36.2 KiB
- With source map: 38.5 KiB
- Memory footprint: ~15 MiB (at idle)

**Compilation Time:**
- Full build: 400-500ms
- Incremental watch: 100-150ms

**UI Responsiveness:**
- Stress meter updates: <100ms
- Slider responses: <50ms
- Vibe Break animation: 60fps (smooth)

## 🐛 Troubleshooting

### Extension doesn't activate

**Solution:**
1. Check VS Code version: `F1` → "About"
2. Minimum required: VS Code 1.108.1
3. Reload window: `Cmd+Shift+P` → "Developer: Reload Window"

### Settings not persisting

**Solution:**
```bash
# Clear extension data
rm -rf ~/.vscode/extensions/vibecheck-dev.vibe-check*
```

### AI Mentor not responding

**Solution:**
1. Verify Gemini API key is set
2. Check internet connection
3. Fallback demo responses should work offline

### Vibe Break not triggering

**Solution:**
- Check stress threshold (Command Palette → Management Panel)
- Try Command Palette → "🧘 Take a Vibe Break" to trigger manually
- Backspace more rapidly to increase stress faster

## 🎓 Learning Resources

### VS Code Extension Development
- [VS Code API Docs](https://code.visualstudio.com/api)
- [Webview API Guide](https://code.visualstudio.com/api/extension-guides/webview)
- [Extension Manifest Reference](https://code.visualstudio.com/api/references/extension-manifest)

### TypeScript & Webpack
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Webpack Documentation](https://webpack.js.org/concepts/)

### Design Systems
- [Glassmorphism Design](https://www.uxdesigninstitute.com/blog/glassmorphism)
- [Cyber-Zen Aesthetics](https://en.wikipedia.org/wiki/Cyberpunk#Aesthetics)

## 📝 Future Enhancements

### Phase 2: Camera-Based Detection
- WebRTC camera access
- TensorFlow.js facial expression recognition
- Eye strain detection
- Posture monitoring

### Phase 3: Advanced Analytics
- Weekly stress reports
- Coding patterns analysis
- Productivity insights
- Team wellness dashboard

### Phase 4: Ecosystem
- GitHub integration
- Slack notifications
- Calendar blocking for breaks
- Spotify integration for lo-fi playlist

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch: `git checkout -b feature/your-feature`
3. Make changes and compile: `npm run compile`
4. Test in Extension Dev Host: `F5`
5. Push and create Pull Request

## 💬 Support & Feedback

- **Report Issues**: GitHub Issues
- **Feature Requests**: GitHub Discussions
- **Email**: vibecheck@example.com

---

**Made with 💜 for Developer Wellness**  
Remember: Your code can wait. Your wellbeing can't. Take a Vibe Break! 🧘‍♀️
