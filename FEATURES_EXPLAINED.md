# Vibe Check Features - Complete Explanation

## 🎯 Overview

Vibe Check is **not a code fixer** - it's a **stress monitor and wellness tool**. It tracks your frustration in real-time and helps you manage stress through breaks and AI guidance.

---

## 🔴 Feature 1: Frustration Tracking (Backspace Counter)

### How It Works

1. **Monitors deletions**: Every time you delete/backspace text, Vibe Check counts it
2. **Time window**: Tracks backspaces in the last 15 seconds (default, configurable)
3. **Calculates stress**: 
   - If you hit backspace 10 times in 15 seconds → stress increases
   - More backspaces = more frustration = higher stress

### Example
```
You're debugging and hit backspace 15 times in 15 seconds
→ System detects 15 deletions
→ Stress increases (more than default threshold)
→ Stress meter shows higher %
```

### How to Change Settings

1. **Click the Vibe Check icon** (😊) in the left sidebar
2. **Look for settings/configuration options** (usually a gear icon)
3. **Find "Backspace Threshold"** slider
4. **Adjust value**: 
   - Default: 10 backspaces per 15 seconds
   - You want: 100 backspaces per 2 minutes?
   - Set: Backspace Threshold = 100, Time Window = 120 seconds

---

## 🔴 Feature 2: Syntax Error Detection

### How It Works

1. **Monitors VS Code errors**: Listens to all TypeScript/JavaScript/Python errors
2. **Counts new errors**: When compilation fails or errors appear, stress increases
3. **Error spike bonus**: If errors suddenly jump (e.g., 0→5 errors), extra stress is added

### Example
```
Your code: const x = 5
Error appears: "Missing semicolon"
→ System detects new error
→ Stress increases
→ If 3+ errors appear at once, stress jumps more
```

### Important: Vibe Check DOES NOT FIX ERRORS
- ❌ It doesn't auto-fix your code
- ✅ It only monitors and tracks them as stress indicators
- ✅ You still fix errors manually as usual

---

## 😊 Feature 3: Stress Meter & Status Bar

### What You See

In the **bottom status bar**, you see an emoji that changes:
- 😊 (Happy) = 0-20% stress
- 😐 (Neutral) = 21-40% stress
- 😕 (Concerned) = 41-60% stress
- 😠 (Frustrated) = 61-80% stress
- 🤯 (Overwhelmed) = 81-100% stress

### How Stress is Calculated
```
Total Stress = 
  (Backspace deletions / threshold × 100) +
  (Syntax errors × weight) +
  (Facial expression × weight) [if camera available]
```

---

## 🎬 Feature 4: Facial Expression Detection

### Current Status: NOT FULLY WORKING

**Why?** Facial detection requires:
- ✅ A camera connected to your computer
- ✅ Browser/WebView environment with camera permissions
- ❌ Currently a **stub** - waiting for WebView camera integration

### When Will It Work?
- Needs a future update to add camera module
- Will detect: frown, grimace, closed eyes
- Will send data to Vibe Check for stress calculation

### For Now
- Facial detection is disabled
- Stress only calculated from: backspaces + syntax errors

---

## 🧘 Feature 5: Vibe Break Overlay

### When It Triggers

**Automatically when stress reaches 100%**

OR manually: `Cmd+Shift+P` → "Take a Vibe Break"

### What Happens

1. **Full-screen overlay appears** with motivational memes
2. **Memes rotate every 5 seconds** (funny/encouraging messages)
3. **Lo-Fi music plays** (if enabled in settings)
4. **Stress meter resets** after 1 minute
5. **Click anywhere** to close or wait for timeout

### Example
```
You hit 100% stress from too much debugging
→ Vibe Break automatically launches
→ You see 8 rotating motivational memes
→ Lo-Fi music plays in background
→ You take a 1-minute break
→ Stress resets to 0%
→ Back to coding refreshed!
```

---

## 🤖 Feature 6: AI Mentor Sidebar

### What It Does

1. **Listens to your messages** in the sidebar
2. **Provides encouragement** based on your stress level
3. **Suggests break activities**:
   - Take a walk
   - Stretch
   - Get water
   - Listen to music
   - Talk to someone

### How to Use

1. **Click Vibe Check icon** (😊) in left sidebar
2. **Look for "AI Mentor"** panel
3. **Type a message** like "I'm stuck on this bug"
4. **AI responds** with advice and encouragement

### Example Interaction
```
You: "I can't get this to compile"
AI: "Debugging is frustrating! Here's my advice:
     1. Take a 5-minute break (stress is at 85%)
     2. Use rubber duck debugging
     3. Check the error log line by line
     You've got this! 💪"
```

---

## 🎵 Feature 7: Lo-Fi Music Player

### What It Is

- **Embedded YouTube player** playing Lofi Girl 24/7 stream
- **Plays in background** while you code
- **No ads** (embedded directly)

### How to Use

1. Click **"Open Lo-Fi Player"** button
2. Opens in new VS Code tab
3. Music plays continuously
4. You can pause/resume

---

## ⚙️ Feature 8: Settings Management

### Available Settings (in Settings Panel)

| Setting | Range | Default | Purpose |
|---------|-------|---------|---------|
| **Backspace Threshold** | 5-20 | 10 | Backspaces before stress increases |
| **Time Window** | 5-30s | 15s | How long to track backspaces |
| **Error Sensitivity** | 1-10 | 5 | How much errors affect stress |
| **Break Duration** | 5-60s | 60s | How long Vibe Break lasts |
| **Auto-play Lo-Fi** | On/Off | OFF | Auto-start music on startup |

### How to Access Settings

**Option 1: Via Command Palette**
1. `Cmd+Shift+P` → "Vibe Check: Settings"

**Option 2: Via Sidebar**
1. Click Vibe Check icon (😊)
2. Look for settings/gear icon
3. Adjust sliders and save

---

## 📊 How Stress Decreases

Stress **naturally decays** over time when you're not frustrated:
- Every 5 seconds: stress decreases by ~1-2%
- More relaxed typing = faster decay
- No backspacing = no new stress added

---

## 🎯 Typical User Flow

```
1. Open VS Code with Vibe Check enabled
2. Start coding normally
3. Hit a bug, start debugging
4. Backspace a lot + errors appear
5. Stress meter rises (😐 → 😕 → 😠)
6. At 100% stress: 🤯
7. Vibe Break automatically triggers!
8. See memes + hear Lo-Fi music
9. Take a 1-minute break
10. Stress resets
11. Back to coding refreshed!
```

---

## ❓ FAQ

**Q: Does Vibe Check fix my code?**
A: No! It only monitors frustration. You still fix bugs manually.

**Q: Why is facial detection not working?**
A: It's a stub waiting for camera module integration. Future feature!

**Q: Can I disable Vibe Break?**
A: Yes! Adjust "Auto-trigger at" setting to 120% (higher than max) to disable auto-trigger.

**Q: How do I change backspace sensitivity?**
A: Open Settings (Cmd+Shift+P) → adjust "Backspace Threshold" slider.

**Q: Can Lo-Fi play automatically?**
A: Yes! Check "Auto-play Lo-Fi" toggle in settings (coming in next update).

**Q: Does it track other IDEs?**
A: No, only VS Code (it's a VS Code extension).

---

## 🔄 Next Steps

1. **Test the features** by opening the extension
2. **Adjust settings** to match your preferences
3. **Enable auto-play Lo-Fi** (we'll implement this next)
4. **Take breaks** when stress reaches high levels!

---

**Vibe Check is about awareness + wellness, not code fixing! 🧘‍♀️**
