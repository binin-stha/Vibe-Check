# How to Use Vibe Check - Quick Start Guide

## 🎯 Getting Started

### 1. Launch Vibe Check
- **In VS Code**: Press `F5` to launch the Extension Development Host
- A new VS Code window opens with Vibe Check active
- You'll see a **😊 emoji in the status bar** (bottom) and in the activity bar (left side)

---

## 📊 Feature 1: Monitor Your Stress Level

### Where to See It
- **Status Bar** (bottom right): Shows emoji + percentage (e.g., "😐 45%")
- **Emoji meaning**:
  - 😊 = Happy (0-20% stress)
  - 😐 = Neutral (21-40% stress)
  - 😕 = Concerned (41-60% stress)
  - 😠 = Frustrated (61-80% stress)
  - 🤯 = Overwhelmed (81-100% stress)

### What Increases Stress
1. **Backspace a lot** = editing/debugging → stress goes up
2. **Code errors appear** = compilation fails → stress goes up
3. **Both at same time** = maximum stress increase

### What Decreases Stress
- Don't delete/backspace = stress naturally decreases ~2% every 5 seconds
- Stable, confident typing = fast decay

---

## ⚙️ Feature 2: Change Settings

### How to Access Settings

**Method 1: Via Command Palette**
```
Press Cmd+Shift+P
Type: "Preferences: Open Settings (JSON)"
Find: vibeCheck
```

**Method 2: Via GUI (easier)**
```
Click: Code → Settings → Settings
Search: "vibeCheck"
Adjust sliders:
```

### Available Settings

| Setting | What It Does | Range | Default |
|---------|-------------|-------|---------|
| **autoPlayLoFi** | Auto-start music on launch | On/Off | OFF ✅ |
| **backspaceThreshold** | Backspaces to trigger stress | 5-20 | 10 |
| **timeWindow** | How long to track backspaces | 5-30 sec | 15 sec |
| **errorSensitivity** | How much errors affect stress | 1-10 | 5 |

### Example: Change Backspace Sensitivity

You want: "100 backspaces in 2 minutes triggers stress"

**Steps:**
1. Open Settings (Cmd+Shift+P → "Settings")
2. Search: "vibeCheck.backspaceThreshold"
3. Change from `10` to `100`
4. Search: "vibeCheck.timeWindow"
5. Change from `15` to `120` (2 minutes)
6. **Done!** Now you need 100 backspaces in 2 minutes to trigger stress

---

## 🎵 Feature 3: Auto-Play Lo-Fi Music (NEW!)

### Enable Auto-Play

**Quick way:**
1. Open Settings (Cmd+Shift+P → "Settings")
2. Search: "vibeCheck.autoPlayLoFi"
3. Check the box ✅
4. **Reload** VS Code (Cmd+Shift+P → "Reload Window")
5. **Done!** Next time you open VS Code, Lo-Fi starts automatically

### Disable Auto-Play
1. Same steps, uncheck the box
2. Reload

### Manual Lo-Fi Player (Without Auto-Play)
```
Press: Cmd+Shift+P
Type: "Open Lo-Fi Player"
Select: "Vibe Check: Open Lo-Fi Player"
```

This opens a new tab with 24/7 Lofi Girl music embedded.

---

## 🧘 Feature 4: Take a Vibe Break

### When It Happens Automatically
- When stress reaches **100%** → Vibe Break auto-triggers
- Full-screen overlay appears
- 8 motivational memes rotate (5 sec each)
- Lo-Fi music plays
- Takes ~1 minute
- Click to close early

### Trigger Manually
```
Press: Cmd+Shift+P
Type: "Take a Vibe Break"
Select: "Vibe Check: Take a Vibe Break"
```

### What Happens During Vibe Break
1. Full-screen modal appears (glassmorphic design)
2. Meme carousel rotates motivational messages
3. Music plays in background
4. Countdown timer shows
5. Click anywhere to close
6. Stress resets to 0% ✨

---

## 🤖 Feature 5: AI Mentor Advice

### How to Open
1. Click the **😊 emoji** in the left sidebar
2. Look for **"AI Mentor"** panel
3. Type a message like:
   - "I'm stuck on this bug"
   - "I can't get this to compile"
   - "Help me debug this"

### What AI Mentor Does
- Responds with encouragement
- Suggests break activities based on stress
- Provides debugging tips
- Motivates you to keep going!

### Example
```
You: "I've been debugging for 2 hours and nothing works"
AI: "I see your stress is at 92%! Here's my advice:
    1. Take a 5-minute walk
    2. Get some water
    3. Come back fresh and try rubber duck debugging
    You've got this! 💪"
```

---

## 🔄 Feature 6: Reset Stress

### Manual Reset
```
Press: Cmd+Shift+P
Type: "Reset Stress"
Select: "Vibe Check: Reset Stress Meter"
```

### What Happens
- Stress immediately goes to 0% ✨
- Status bar emoji changes to 😊
- You get a motivational message

---

## 📋 Common Scenarios

### Scenario 1: I'm Debugging and Getting Frustrated
```
1. Watch stress meter (status bar) increase
2. When it reaches 80%, take a break early
3. Cmd+Shift+P → "Take a Vibe Break"
4. Or enable auto-play Lo-Fi for background music
```

### Scenario 2: I Want Stricter Backspace Tracking
```
1. Settings → "vibeCheck.backspaceThreshold" → change to 5
2. Now just 5 backspaces triggers stress
3. Settings → "vibeCheck.timeWindow" → change to 5 sec
4. Now tracked in only 5-second window (stricter!)
```

### Scenario 3: I Want Lo-Fi Playing by Default
```
1. Settings → "vibeCheck.autoPlayLoFi" → Check ✅
2. Reload VS Code
3. Every time you open it, Lo-Fi starts automatically!
```

### Scenario 4: I Want Lenient Backspace Tracking
```
1. Settings → "vibeCheck.backspaceThreshold" → 20
2. Settings → "vibeCheck.timeWindow" → 30 sec
3. Now need 20 backspaces in 30 seconds to trigger stress
```

---

## 🚨 Troubleshooting

### **Problem: "Extension 'undefined_publisher.vibe-check' not found"**
**Solution:** 
- Close and reopen (F5)
- This only happens first time after install

### **Problem: Auto-play Lo-Fi not working**
**Steps:**
1. Make sure checkbox is enabled in Settings
2. Reload VS Code (Cmd+Shift+P → "Reload Window")
3. Wait 1-2 seconds after VS Code opens for music to start

### **Problem: Can't find settings**
**Try:**
1. Cmd+Shift+P → "Preferences: Open Settings (JSON)"
2. Search for `vibeCheck`
3. Or use GUI: Settings icon (gear) → search "vibeCheck"

### **Problem: Stress keeps increasing for no reason**
**Causes:**
1. You're backspacing/editing frequently
2. Code has syntax errors
3. Try: "Reset Stress" command

---

## 🎓 Feature Explanations

### Why Track Backspace?
- Backspacing = editing/debugging = likely frustrated
- More backspace = more frustration
- System reflects your actual frustration level!

### Why Track Syntax Errors?
- Compile errors = blocking progress
- Sudden errors = big stress spike
- System detects and responds!

### Why Auto-Play Lo-Fi?
- Lo-Fi helps focus and relax
- Auto-start saves you clicking
- Optional toggle: disable anytime

### Why Emoji in Status Bar?
- Quick visual check of stress level
- No need to open panels
- Glance and know your vibe!

---

## 💡 Pro Tips

1. **Enable auto-play Lo-Fi** → Better focus throughout coding session
2. **Set stricter backspace threshold** → Get early warnings
3. **Check stress level frequently** → Take breaks before 100%
4. **Use "Reset Stress" after breaks** → Fresh mental start
5. **Talk to AI Mentor** → Get motivation + advice

---

## 📞 Questions?

All features explained in: `FEATURES_EXPLAINED.md`

Detailed API reference: `API_REFERENCE.md`

Build/deploy guide: `BUILD_GUIDE.md`

---

**Vibe Check is about awareness + wellness, not productivity tracking! 🧘‍♀️**

**Enjoy your coding with better stress management! 💜**
