# 🚀 How to Launch Vibe Check

## Quick Launch (30 seconds)

```bash
cd /Users/bininshrestha/Desktop/vibe\ check
npm run compile
# Then press F5 in VS Code
```

## Step-by-Step Launch Guide

### Step 1: Navigate to Project
```bash
cd /Users/bininshrestha/Desktop/vibe\ check
```

### Step 2: Install Dependencies (if needed)
```bash
npm install
```

### Step 3: Compile the Extension
```bash
npm run compile
```

You should see:
```
webpack 5.104.1 compiled successfully in 400ms
```

### Step 4: Launch in VS Code

**Option A: Debug Mode (Recommended)**
1. Open the project in VS Code
2. Press `F5` or go to Run → Start Debugging
3. A new VS Code window opens with the extension active

**Option B: Watch Mode (Development)**
```bash
npm run watch
```

Then press `F5` to launch. The extension auto-recompiles on file changes.

**Option C: Package for Distribution**
```bash
npm run package
```

Creates a minified bundle in the `dist/` folder.

---

## 🧪 Testing the Extension

### 1. Verify It's Running
- Look for info message: "Vibe Check is watching your coding vibes! 👁️‍🗨️"
- Check status bar (bottom-right) for "😎 Vibe: 100%"

### 2. Test Frustration Tracking
**Trigger backspace detection:**
1. Open any file
2. Type some text
3. Hit backspace 15+ times rapidly
4. Watch status bar emoji change from 😎 to 😰

**Trigger error detection:**
1. Create a TypeScript file
2. Add a syntax error (e.g., missing semicolon or bracket)
3. Watch stress level increase

### 3. Test Vibe Break
1. Keep triggering frustration until stress reaches 100%
2. Full-screen overlay appears with memes
3. Lo-Fi beats play automatically
4. Press ESC to dismiss or wait for auto-close

### 4. Test AI Mentor
1. Click "Vibe Check" in Activity Bar (left sidebar)
2. Click "Vibe Mentor" tab
3. Type a message or click "📊 Analyze"
4. AI responds with support

### 5. Test Status Bar
1. Click the status bar indicator (bottom-right)
2. Stress resets to 0%
3. Emoji changes back to 😎

---

## 🔧 Configuration for Testing

### Enable AI Features
```json
{
  "vibe-check.geminiApiKey": "YOUR_API_KEY_HERE"
}
```

Get a free key from: https://makersuite.google.com/app/apikey

### Adjust for Testing
```json
{
  "vibe-check.stressThreshold": 50,              // Lower = test break easier
  "vibe-check.backspaceThreshold": 5,            // Lower = detect faster
  "vibe-check.stressDecayRate": 0,               // 0 = stress stays put (easier to test)
  "vibe-check.stressDecayInterval": 1000         // Faster decay for testing
}
```

---

## 🐛 Troubleshooting

### Extension Won't Activate
```bash
# Rebuild from scratch
npm install
npm run compile
```

Then reload VS Code (Cmd+R).

### No Stress Level Changes
1. Check that you're typing in an active editor
2. Try more rapid backspaces (15+ in succession)
3. Check settings aren't overridden
4. Look at Output tab for error messages

### Vibe Break Won't Show
1. Manually set stress to 100 using settings
2. Try triggering with `Cmd+Shift+P` → "Take a Vibe Break"
3. Check that WebView is enabled

### AI Not Responding
1. Check internet connection
2. Verify API key is correct (if using AI features)
3. Disable firewall/VPN temporarily
4. Try demo mode without API key

### UI Looks Broken
```bash
npm run compile
# Reload extension (Cmd+R)
```

---

## 📊 What to See When Running

### On Startup
```
[EXTENSION OUTPUT]
Vibe Check activated! 🧘‍♀️
```

### In Status Bar
```
😎 Vibe: 100%  ← Click to reset
```

### In Activity Bar
```
🙂 Vibe Check  ← Click to expand
  └─ Vibe Mentor  ← Chat interface
```

### When Frustrated
```
Stress Level: 45%
Status Bar: 😐 Vibe: 55%
```

### At 100% Stress
```
[Full-Screen Modal Appears]
✨ VIBE CHECK ✨
😤 Even bugs have bugs!
🎵 [Lo-Fi beats playing]
```

---

## 🎮 Commands to Test

Press `Cmd+Shift+P` and try:

1. **"Vibe Check: Take a Vibe Break"**
   - Manually triggers the wellness break

2. **"Vibe Check: Reset Stress Meter"**
   - Instantly sets stress to 0%

3. **Type "Vibe"**
   - See all Vibe-related commands

---

## 📱 Testing Checklist

- [ ] Extension activates on startup
- [ ] Status bar shows vibe indicator
- [ ] Backspace tracking works
- [ ] Stress increases with errors
- [ ] Stress decreases over time
- [ ] Vibe Break shows at 100%
- [ ] Memes rotate smoothly
- [ ] Lo-Fi beats play
- [ ] AI Mentor sidebar responds
- [ ] Code analysis works
- [ ] Status bar click resets stress
- [ ] No console errors
- [ ] Emoji displays correctly
- [ ] Colors are vibrant
- [ ] Animations are smooth

---

## 📁 Project Files Included

### Source Code (5 files)
```
src/extension.ts              Main orchestrator
src/frustrationTracker.ts     Stress detection
src/vibeBreakManager.ts       Wellness overlay
src/aiMentor.ts             AI chat sidebar
src/statusBar.ts            Indicator UI
```

### Documentation (8 files)
```
README.md                   Main guide
QUICKSTART.md              2-minute setup
FEATURES.md                Feature descriptions
CONFIGURATION.md           Settings guide
DEVELOPMENT.md             Dev guide
ARCHITECTURE.md            System design
CHANGELOG.md               Version history
PROJECT_SUMMARY.md         This summary
```

### Configuration (5 files)
```
package.json               Project metadata
tsconfig.json             TypeScript config
webpack.config.js         Bundler config
.vscode/launch.json       Debug config
.vscode/settings.json     IDE settings
```

---

## ✅ Success Indicators

### You'll know it's working when:

1. ✅ Extension message appears on startup
2. ✅ Status bar shows "Vibe: 100%" with emoji
3. ✅ Sidebar shows "Vibe Mentor" tab
4. ✅ Backspacing changes the emoji
5. ✅ Full-screen overlay appears at 100%
6. ✅ AI responds to messages
7. ✅ No errors in VS Code Output

---

## 🚀 Next Steps

### After Launching

1. **Read the Docs**
   - Start with README.md
   - Check QUICKSTART.md for tips

2. **Customize It**
   - Edit settings in CONFIGURATION.md
   - Modify memes in src/vibeBreakManager.ts
   - Add your API key for AI

3. **Extend It**
   - Read DEVELOPMENT.md
   - Review ARCHITECTURE.md
   - Add custom features

4. **Share It**
   - Share with other developers
   - Report issues on GitHub
   - Contribute improvements

---

## 🎯 Key Shortcuts

| Action | Command |
|--------|---------|
| Launch extension | F5 |
| Reload extension | Cmd+R (in dev window) |
| Open commands | Cmd+Shift+P |
| Toggle sidebar | Cmd+B |
| Open Output | Cmd+Shift+U |
| View Diagnostics | Cmd+Shift+M |

---

## 📞 Need Help?

1. Check README.md for FAQs
2. Review DEVELOPMENT.md for architecture
3. Look at FEATURES.md for usage
4. Check console for error messages
5. Rebuild with `npm run compile`

---

## 🎉 Ready?

```bash
cd /Users/bininshrestha/Desktop/vibe\ check
npm run compile
# Press F5 in VS Code
# Enjoy your vibe check! 🧘‍♀️✨
```

**Welcome to Vibe Check! Your coding companion is ready.** 💜✨

---

**Version**: 0.0.1  
**Status**: Production-Ready  
**Last Updated**: January 18, 2025  
**Compiled**: ✅ Successfully  

Keep coding, keep vibing! 🚀
