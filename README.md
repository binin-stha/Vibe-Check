# Vibe Check 🧘‍♀️✨

Monitor your coding frustration in real-time and boost your mental wellness with AI-powered guidance, wholesome memes, and lo-fi vibes. **Vibe Check** is a VS Code extension designed to help developers stay zen while crushing code.

---

## ✨ Features at a Glance

### 📊 Real-Time Frustration Tracking
- **Backspace Monitor**: Detects rapid editing patterns (>10 backspaces in 15 seconds)
- **Syntax Error Detection**: Tracks compilation errors in real-time
- **Dynamic Stress Meter**: Visual 0-100% stress level indicator
- **Auto-Relaxation**: Stress naturally decreases by 2% every 5 seconds

### 🎉 Vibe Break Overlay
When stress hits 100%, take an immersive wellness break:
- 🎨 Full-screen glassmorphic UI with smooth animations
- 🖼️ Rotating gallery of 8 wholesome, encouraging memes (3-second intervals)
- 🎵 Embedded lo-fi beats to set the perfect mood
- ⌨️ Press ESC to dismiss or auto-closes after rotation cycle
- 🌿 Floating zen animation with purple and green gradients

### 💬 AI Mentor Sidebar
Intelligent AI support right in your sidebar powered by **Google Gemini API**:
- 💡 Get real-time explanations for code errors
- 📊 Code analysis with "Analyze" button for instant feedback
- 🧠 Stress-aware responses that adapt to your current vibe
- 🎯 Demo mode with witty fallbacks (works without API key)
- 📜 Persistent message history for context

### 📍 Status Bar Indicator
- 🎨 Color-coded stress status (green = relaxed, red = stressed)
- 😎 Emoji mood display that changes with your vibe
- 🔄 Click to instantly reset your stress meter
- 📈 Real-time stress monitoring at a glance

### ⚙️ Customizable Settings
Fine-tune Vibe Check to match your workflow:
- **Backspace Threshold**: Adjust sensitivity (5-20 backspaces)
- **Time Window**: Change tracking period (5-30 seconds)
- **Error Sensitivity**: Control how much errors affect stress (1-10)
- **Auto Lo-Fi**: Toggle automatic lo-fi playback on startup
- **API Configuration**: Set OpenRouter API for Roasting Mode (optional)

---

## 🎨 Design Philosophy

**Cyber-Zen Aesthetic**: Merging mindfulness with cyberpunk vibes
- **Color Palette**: Deep Purple (#1a0033, #a82be2) + Soft Green (#22b14c)
- **UI Style**: Glassmorphism with soft blur effects and glowing borders
- **Animation**: Smooth transitions and floating background elements
- **Typography**: Clean, modern fonts with clear hierarchy

---

## 🚀 Getting Started

### Prerequisites
- VS Code 1.108.1 or higher
- Node.js 18+ (for development)

### Installation

**From VS Code Marketplace:**
1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "Vibe Check"
4. Click Install

**From Source:**
```bash
git clone https://github.com/yourusername/vibe-check.git
cd vibe-check
npm install
npm run compile
```

### Launch & Development
```bash
# Compile TypeScript
npm run compile

# Watch mode for development
npm run watch

# Run tests
npm test

# Run ESLint
npm run lint

# Build for production
npm run package
```

Press `F5` in VS Code to launch the extension in debug mode.

---

## 📋 Commands

Available commands in the Command Palette (Ctrl+Shift+P / Cmd+Shift+P):

| Command | Description |
|---------|-------------|
| **Take a Vibe Break** | Trigger the full-screen wellness break overlay |
| **Reset Stress Meter** | Instantly reset your stress level to 0% |
| **Open Lo-Fi Player** | Launch the lo-fi beats player |

---

## ⚙️ Configuration

Open VS Code Settings (Cmd+,) and search for "Vibe Check" to customize:

```json
{
  "vibe-check.openrouterApiKey": "",
  "vibe-check.openrouterModel": "qwen/qwen3-coder:free",
  "vibeCheck.autoPlayLoFi": false,
  "vibeCheck.backspaceThreshold": 10,
  "vibeCheck.timeWindow": 15,
  "vibeCheck.errorSensitivity": 5
}
```

**Settings Reference:**
- `openrouterApiKey`: Your OpenRouter API key (get free at [openrouter.ai](https://openrouter.ai))
- `openrouterModel`: LLM model for Roasting Mode (default: `qwen/qwen3-coder:free`)
- `autoPlayLoFi`: Auto-start lo-fi music when extension activates
- `backspaceThreshold`: Backspaces per time window to trigger stress increase (5-20)
- `timeWindow`: Duration to track backspaces in seconds (5-30)
- `errorSensitivity`: Weight of syntax errors on stress level (1-10)

---

## 🎯 How It Works

### Stress Level Calculation

```
Total Stress = Base Stress + Backspace Contribution + Error Contribution - Natural Decay

Backspace Contribution: +15 when >threshold in time window
Error Contribution: +5 per new syntax error
Natural Decay: -2% every 5 seconds
Max Stress: 100% (triggers Vibe Break)
```

### Vibe Break Trigger
When stress reaches 100%:
1. ✅ Full-screen overlay appears
2. 🎵 Lo-fi beats start playing
3. 🖼️ Meme gallery begins rotating
4. 🎨 Zen background animations activate
5. ⏰ Auto-closes after 30 seconds or press ESC

### AI Mentor Interaction
1. 💬 Chat appears in sidebar
2. 🔍 Type questions or hit "Analyze" for code feedback
3. 🧠 AI responds with context-aware, stress-aware messages
4. 📚 Full conversation history is maintained

---

## 📦 Project Structure

```
vibe-check/
├── src/
│   ├── extension.ts              # Extension entry point
│   ├── statusBar.ts              # Status bar indicator
│   ├── frustrationTracker.ts      # Backspace & error monitoring
│   ├── vibeBreakManager.ts        # Vibe Break overlay
│   ├── aiMentor.ts                # AI chat sidebar
│   ├── lofiController.ts          # Lo-fi player integration
│   ├── syntaxErrorMonitor.ts      # Error detection
│   ├── settingsManager.ts         # Configuration handling
│   ├── roastingEngine.ts          # Optional Roasting Mode
│   └── test/
│       └── extension.test.ts      # Test suite
├── rojit/chaotic-rubber-duck/    # Next.js app for roasting
├── package.json
├── tsconfig.json
├── webpack.config.js
├── tailwind.config.js
└── README.md
```

---

## 🔑 Key Technologies

- **VS Code API**: Extension development framework
- **TypeScript**: Type-safe development
- **Webpack**: Module bundling
- **Google Gemini API**: AI mentor responses
- **OpenRouter API**: Optional advanced model access
- **Next.js**: Backend for roasting features
- **Tailwind CSS**: UI styling

---

## 🎓 Use Cases

✅ **For the Frustrated Developer**: Get real-time emotional support during tough debugging sessions

✅ **For the Perfectionist**: Track and manage stress patterns to maintain sustainable coding practices

✅ **For the Sleep-Deprived**: Wholesome memes and lo-fi beats to keep spirits up during late-night sessions

✅ **For Teams**: Share stress management practices and wellness tips with your development team

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

**Development Setup:**
```bash
npm install
npm run watch-tests  # Run tests in watch mode
npm run lint         # Check code quality
```

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- Inspired by the need for better developer mental health tools
- Lo-fi beats community for the chill vibes
- VS Code team for the amazing extension API
- Our users for making Vibe Check better every day ✨

---

## 📞 Support & Feedback

Got ideas? Found a bug? Have feedback?

- 🐛 **Report Issues**: Open an issue on GitHub
- 💬 **Discussions**: Join our community discussions
- ⭐ **Star Us**: If you love Vibe Check, give us a star!

---

## 🚀 Version History

**v0.0.1** (Current - January 2025)
- ✅ Real-time frustration tracking
- ✅ Vibe Break overlay with meme gallery
- ✅ AI Mentor sidebar with Gemini API
- ✅ Status bar indicator
- ✅ Lo-fi player integration
- ✅ Cyber-Zen design system

---

**Keep coding. Keep vibing. Stay zen.** 🧘‍♀️✨
```bash
npm run watch
```

### Enable AI Features
Get a free API key from [Google AI Studio](https://makersuite.google.com/app/apikey) and add to settings:
```json
{
  "vibe-check.geminiApiKey": "YOUR_API_KEY"
}
```

## 📋 How It Works

**Frustration Tracking:**
- Monitors backspace frequency (>10 in 15s = +15 stress)
- Tracks syntax errors (+5 stress per error)
- Stress naturally decreases (2% every 5 seconds)

**Vibe Break Trigger:**
- When stress reaches 100%, full-screen overlay appears
- Rotating meme gallery with lo-fi beats
- Stress resets to 0% after break

**AI Mentor:**
- Chat sidebar with stress-aware responses
- Code analysis button for instant feedback
- Works with or without API key (demo mode)

## 🎮 Commands

- `Take a Vibe Break` - Manually trigger wellness break
- `Reset Stress Meter` - Instant stress reset
- `Analyze` - Get AI feedback on current code

## 📁 Project Structure

```
src/
├── extension.ts           # Main entry point
├── frustrationTracker.ts  # Frustration detection
├── vibeBreakManager.ts    # Overlay & animations
├── aiMentor.ts           # AI sidebar chat
└── statusBar.ts          # Status bar indicator
```

## 🛠️ Development

```bash
npm run compile      # Build
npm run watch        # Watch mode
npm run package      # Production bundle
npm test             # Run tests
```

## 📝 License

MIT License - Feel free to use and modify!

---

**Remember**: Every error is just a feature waiting to be born. You got this! 🚀✨
