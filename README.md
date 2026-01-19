# Vibe Check 🧘‍♀️✨

A VS Code extension that monitors your coding frustration in real-time and supports your mental wellness with AI-powered guidance, wholesome memes, and lo-fi vibes.

## 🎯 Core Features

### 1. **Real-Time Frustration Tracking**
- **Backspace Frequency Monitor**: Tracks rapid backspace patterns (>10 backspaces in 15 seconds)
- **Syntax Error Detection**: Monitors code errors and adjusts stress level accordingly
- **Stress Meter**: Visual representation of your stress level (0-100%)

### 2. **Vibe Break Overlay** 🎉
When stress reaches 100%, the extension triggers a full-screen wellness break featuring:
- **Rotating Gallery**: Wholesome, encouraging memes that celebrate your coding journey
- **Lo-Fi Audio**: Embedded YouTube lo-fi beats (30-second curated clip)
- **Cyber-Zen Design**: Beautiful glassmorphism UI with deep purples and soft greens
- **Auto-rotation**: Memes rotate every 3 seconds for maximum vibe

### 3. **AI Mentor Sidebar** 💬
An intelligent sidebar chat powered by Google Gemini API:
- **Real-time Support**: Get funny, low-pressure explanations for code errors
- **Code Analysis**: Hit "Analyze" to get AI feedback on your current code
- **Stress-Aware**: Responds differently based on your stress level
- **Demo Mode**: Works without API key using witty fallback responses

### 4. **Status Bar Vibe Score** 📊
- **Color-Coded Indicator**: Green when relaxed, red when stressed
- **Emoji Status**: Changes emoji based on your vibe level (😎 → 😐 → 😱)
- **Quick Reset**: Click to instantly reset stress meter

### 5. **Auto-Relaxation Mode**
- Stress naturally decreases over time (2% every 5 seconds)
- Encourages sustainable work patterns

## 🎨 Cyber-Zen Design

- **Color Palette**: Deep Purple (#1a0033, #a82be2) + Soft Green (#22b14c)
- **UI Style**: Glassmorphism with rounded corners, glows, and smooth animations
- **Aesthetic**: Zen meets cyberpunk for the perfect coding vibe

## 🚀 Quick Start

### Installation
```bash
npm install
npm run compile
```

### Launch
Press `F5` in VS Code or run:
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
