# Vibe Check - Quick Reference Card

## 🚀 Getting Started (2 Minutes)

### 1. Install & Run
```bash
cd "/Users/bininshrestha/Desktop/vibe check"
npm install
npm run compile
```

### 2. Launch in VS Code
```bash
npm run watch    # Continuous compilation
# Then press F5 to open Extension Development Host
```

### 3. Enable AI (Optional)
- Get API key: [Google AI Studio](https://makersuite.google.com/app/apikey)
- Add to settings: `"vibe-check.geminiApiKey": "YOUR_KEY"`

## 📊 How It Works

| Event | Stress Impact | Detection |
|-------|---------------|-----------|
| >10 backspaces in 15s | +15% | Automatic |
| New syntax error | +5% per error | Automatic |
| Time passes (5s) | -2% | Automatic |
| Vibe Break complete | Reset to 0% | Automatic |
| Status bar click | Reset to 0% | Manual |

## 🎮 Essential Commands

| Command | Shortcut | Function |
|---------|----------|----------|
| Take a Vibe Break | Cmd+Shift+P → "Vibe" | Manual wellness break |
| Reset Stress Meter | Click status bar | Instant stress reset |
| Analyze Code | Sidebar "📊 Analyze" | AI code feedback |
| Open AI Chat | Click Vibe Mentor tab | Talk to AI |

## 🎨 UI Components

### Status Bar
```
📍 Bottom Right of VS Code
😎 Vibe: 95%    ← Click to reset
Color: Green (relaxed) or Red (stressed)
```

### Vibe Mentor Sidebar
```
💬 Vibe Mentor
┌─────────────────┐
│ Chat history    │
├─────────────────┤
│ [Send] [Analyze]│
└─────────────────┘
```

### Vibe Break Overlay
```
Full-Screen Experience (when stress = 100%)
✨ Rotating memes every 3s
🎵 Lo-Fi beats on loop
🎨 Beautiful glassmorphic UI
⏱️  Auto-closes after ~30s (or press ESC)
```

## 🔧 Key Settings

```json
{
  "vibe-check.geminiApiKey": "your_key_here",
  "vibe-check.stressThreshold": 100,
  "vibe-check.backspaceThreshold": 10,
  "vibe-check.trackingWindow": 15000,
  "vibe-check.stressDecayRate": 2,
  "vibe-check.stressDecayInterval": 5000
}
```

## 📁 Project Structure

```
vibe-check/
├── src/
│   ├── extension.ts           ⚙️  Main orchestrator
│   ├── frustrationTracker.ts  📊 Stress detection
│   ├── vibeBreakManager.ts    🎉 Overlay UI
│   ├── aiMentor.ts           💬 Chat sidebar
│   ├── statusBar.ts          📍 Bottom indicator
│   └── test/
│       └── extension.test.ts  ✓ Tests
├── dist/                      🎁 Compiled output
├── README.md                  📖 User guide
├── FEATURES.md               ✨ Detailed features
├── DEVELOPMENT.md            🛠️  Dev guide
├── CONFIGURATION.md          ⚙️  Settings guide
└── package.json              📦 Dependencies
```

## 🐛 Debugging

### View Logs
```
Cmd+Shift+U → Select "Vibe Check" from dropdown
```

### Test Frustration Tracking
1. Rapid-fire backspaces (>10 in 15s) to increase stress
2. Create syntax errors to add more stress
3. Watch status bar emoji change
4. At 100%, Vibe Break triggers automatically

### Reload Extension
```
Cmd+R (in Extension Development Host window)
```

## 💡 Pro Tips

1. **Test Demo Mode**: Run without API key to see fallback responses
2. **Customize Memes**: Edit meme array in `vibeBreakManager.ts`
3. **Adjust Sensitivity**: Change `backspaceThreshold` for different styles
4. **Auto-Refresh**: Use `npm run watch` during development
5. **Check Compilation**: Watch for webpack output messages

## 🎯 Feature Highlights

✅ **Works Without API Key** - Full functionality in demo mode
✅ **Real-Time Monitoring** - No performance impact
✅ **Beautiful UI** - Cyber-Zen aesthetic with animations
✅ **Supportive Tone** - Funny, low-pressure responses
✅ **Customizable** - Easy to modify and extend
✅ **Zero Setup** - Activate and start using immediately

## 📞 Common Issues

| Problem | Solution |
|---------|----------|
| Extension won't activate | Reload window (Cmd+R) |
| WebView not showing | Check browser dev tools |
| API requests fail | Verify internet & API key |
| Stress not increasing | Try more backspaces or errors |
| UI looks broken | Rebuild: `npm run compile` |

## 🔗 Useful Links

- [VS Code API Docs](https://code.visualstudio.com/api)
- [Google Gemini API](https://ai.google.dev/)
- [Cyber-Zen Color Palette](https://www.google.com/search?q=purple+green+gradient+palette)

## 🎉 Next Steps

1. ✅ Run `npm install` and `npm run compile`
2. ✅ Press F5 to launch in Extension Development Host
3. ✅ Start typing and watch stress meter change
4. ✅ Hit 100% stress to see Vibe Break
5. ✅ Click Vibe Mentor tab to chat with AI
6. ✅ Click status bar to reset stress

---

**Ready to code with vibes? Let's goooo!** 🚀✨💜

For detailed documentation, see:
- 📖 README.md - Feature overview
- ✨ FEATURES.md - Deep dive into each feature
- 🛠️  DEVELOPMENT.md - Architecture and extending
- ⚙️  CONFIGURATION.md - Custom setup options
