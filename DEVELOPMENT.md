# Vibe Check Development Guide

## Project Overview

Vibe Check is a VS Code extension built with TypeScript and Webpack that monitors developer wellness through frustration tracking and provides AI-powered support.

## Architecture

### Core Components

1. **FrustrationTracker** (`src/frustrationTracker.ts`)
   - Monitors backspace frequency and syntax errors
   - Emits stress level changes
   - Calculates vibe score

2. **VibeBreakManager** (`src/vibeBreakManager.ts`)
   - Creates and manages the full-screen Vibe Break overlay
   - Handles meme rotation and animations
   - Embeds lo-fi beats via YouTube

3. **AIMentorProvider** (`src/aiMentor.ts`)
   - Implements VS Code WebviewViewProvider
   - Manages chat interface and message history
   - Integrates with Google Gemini API
   - Provides demo responses when API key is unavailable

4. **StatusBarManager** (`src/statusBar.ts`)
   - Creates and updates status bar indicator
   - Color-codes based on vibe score
   - Shows emoji based on stress level

5. **Extension** (`src/extension.ts`)
   - Main entry point
   - Orchestrates all components
   - Handles command registration
   - Implements stress decay loop

## Data Flow

```
User Types
    ↓
FrustrationTracker.recordBackspace()
    ↓
stressLevel increases
    ↓
onStressChange event fires
    ↓
Extension listens & updates:
  - StatusBar (visual indicator)
  - AIMentor (context message)
  - VibeBreak (if stress >= 100)
    ↓
StressDecayInterval decreases stress every 5s
```

## Key Algorithms

### Backspace Detection
```typescript
if (change.text === '' && change.rangeLength > 0) {
  // This is a deletion/backspace
  recordBackspace(change.rangeLength);
}
```

### Stress Accumulation
```typescript
// Backspace threshold: >10 in 15s window
if (this.backspaceLog.length > 10) {
  this.increaseStress(15);
}

// Error accumulation: +5 per new error
newErrors = currentErrorCount - previousErrorCount;
this.increaseStress(newErrors * 5);
```

### Natural Decay
```typescript
// Every 5 seconds, reduce stress by 2%
const stressDecayInterval = setInterval(() => {
  if (frustrationTracker.getStressLevel() > 0) {
    frustrationTracker.decreaseStress(2);
  }
}, 5000);
```

## WebView Communication

### Vibe Break Overlay
```typescript
// Extension → WebView
this.vibePanel.webview.postMessage({
  command: 'updateMeme',
  meme: this.memes[this.memeIndex]
});

// WebView → Extension
vscode.postMessage({ command: 'closeVibeBreak' });
```

### AI Mentor Sidebar
```typescript
// Extension → WebView
webview.postMessage({
  command: 'addMessage',
  message: { role: 'assistant', content: response }
});

// WebView → Extension
vscode.postMessage({
  command: 'sendMessage',
  text: userMessage
});
```

## API Integration

### Google Gemini API

The AI Mentor integrates with Google's Generative AI API:

```typescript
const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  }
);
```

## Styling System

### Cyber-Zen Aesthetic
- **Primary Colors**: Deep purples (#1a0033, #a82be2) and soft greens (#22b14c)
- **Effects**: Glassmorphism with backdrop-filter: blur(10px)
- **Animations**: Smooth transitions and keyframe animations
- **Typography**: System fonts for performance

### CSS Best Practices
- Use inline styles in WebView HTML (no external stylesheets)
- Employ CSS variables for color consistency
- Implement responsive animations
- Keep animations under 400ms for smoothness

## Testing

### Running Tests
```bash
npm test
```

### Test Structure
Tests are located in `src/test/extension.test.ts`

### Manual Testing Checklist
- [ ] Extension activates on startup
- [ ] Backspace tracking works
- [ ] Stress meter updates
- [ ] Vibe Break shows at 100% stress
- [ ] AI Mentor responds to messages
- [ ] Status bar indicator updates color
- [ ] Reset command works
- [ ] Auto-decay reduces stress

## Building & Packaging

### Development Build
```bash
npm run compile
```

### Watch Mode
```bash
npm run watch
```

### Production Package
```bash
npm run package
```

This creates a minified, source-map-less build for distribution.

## Debugging

### Enable Debug Output
```json
{
  "vibe-check.debugMode": true
}
```

### View Extension Logs
1. Open Output panel (Cmd+Shift+U)
2. Select "Vibe Check" from dropdown

### Debug in VS Code
1. Press F5 to launch Extension Development Host
2. Open DevTools (Cmd+Shift+I)
3. Inspect console for errors

## Performance Considerations

1. **Event Debouncing**: Text document changes fire frequently—consider debouncing
2. **Memory**: Store only recent backspace timestamps to avoid memory leaks
3. **API Calls**: Cache API responses to reduce request volume
4. **WebView**: Minimize DOM updates for smooth animations

## File Structure
```
/Users/bininshrestha/Desktop/vibe check/
├── src/
│   ├── extension.ts           # Main orchestrator
│   ├── frustrationTracker.ts  # Frustration logic
│   ├── vibeBreakManager.ts    # Overlay UI
│   ├── aiMentor.ts           # AI sidebar
│   ├── statusBar.ts          # Status bar UI
│   └── test/
│       └── extension.test.ts  # Tests
├── dist/                      # Compiled output
├── node_modules/              # Dependencies
├── package.json               # Project config
├── tsconfig.json             # TypeScript config
├── webpack.config.js         # Bundle config
└── README.md                  # User guide
```

## Adding New Features

### Feature Checklist
1. Create new TypeScript file in `src/`
2. Implement class with event emitters as needed
3. Register in `extension.ts`
4. Add UI to appropriate WebView if needed
5. Test with `npm run compile`
6. Update documentation

### Example: Adding a New Meme
1. Add to `memes` array in `vibeBreakManager.ts`
2. Increase `startVibeSession()` loop count if needed
3. Test rotation and display

## Troubleshooting

### Extension Won't Activate
- Check `activationEvents` in `package.json`
- Verify no compilation errors: `npm run compile`
- Reload VS Code window (Cmd+R)

### WebView Content Not Showing
- Verify HTML is valid
- Check WebView options allow scripts and resources
- Use `vscode.postMessage()` for communication

### API Requests Failing
- Verify API key is correct
- Check network connectivity
- Review API quota limits
- Test with curl: `curl -X POST https://generativelanguage.googleapis.com/...`

## Contributing Guidelines

1. Fork the repository
2. Create feature branch: `git checkout -b feature/my-feature`
3. Make changes with clear commits
4. Test thoroughly
5. Submit pull request with description

## Resources

- [VS Code API Docs](https://code.visualstudio.com/api)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Webpack Documentation](https://webpack.js.org/)
- [Google Generative AI API](https://ai.google.dev/)

## License

MIT License - See LICENSE file for details

---

**Happy coding! Remember: your mental health matters! 💜🧘‍♀️**
