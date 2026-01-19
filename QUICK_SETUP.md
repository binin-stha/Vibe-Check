# Vibe Check - Quick Reference Card

## 🎯 How to Enable Auto-Play Lo-Fi (2 Steps)

```
1. Open Settings: Cmd+Shift+P → Search "vibeCheck.autoPlayLoFi"
2. Check the box ✅
3. Reload: Cmd+Shift+P → "Reload Window"
Done! Music starts next time you open VS Code 🎵
```

---

## ⚙️ How to Change Backspace Sensitivity

**Example: Want 100 backspaces in 2 minutes instead of 10 in 15 seconds?**

```
1. Settings → Search "vibeCheck.backspaceThreshold" → Change 10 → 100
2. Settings → Search "vibeCheck.timeWindow" → Change 15 → 120 (seconds)
3. Save
Done! Now much more lenient tracking ✅
```

**Other Options:**
- Stricter: Set threshold to 5, window to 5 seconds
- Moderate: Keep defaults (10 backspaces, 15 sec)
- Lenient: Set threshold to 20, window to 30 seconds

---

## 🎵 Lo-Fi Music Options

| Option | How | When |
|--------|-----|------|
| **Auto-play** | Enable in Settings | Every time you open VS Code |
| **Manual** | Cmd+Shift+P → "Open Lo-Fi Player" | Only when you click command |
| **Toggle** | Settings → vibeCheck.autoPlayLoFi | Change anytime |

---

## 📊 All Available Settings

| Setting | Range | What It Does |
|---------|-------|-------------|
| `autoPlayLoFi` | On/Off | Auto-start music |
| `backspaceThreshold` | 5-20 | Backspaces to trigger stress |
| `timeWindow` | 5-30 sec | How long to track backspaces |
| `errorSensitivity` | 1-10 | How much errors affect stress |

---

## 🎮 All Commands

```
Cmd+Shift+P, then type:

"Take a Vibe Break"            → Manual break + memes
"Reset Stress Meter"           → Stress to 0%
"Open Lo-Fi Player"            → Music in new tab
"Preferences: Open Settings"   → Adjust all settings
```

---

## 😊 Stress Level Indicators

| Emoji | Stress | Color | Meaning |
|-------|--------|-------|---------|
| 😊 | 0-20% | Green | Happy, relaxed |
| 😐 | 21-40% | Yellow | Neutral |
| 😕 | 41-60% | Orange | Concerned |
| 😠 | 61-80% | Red | Frustrated |
| 🤯 | 81-100% | Dark Red | Overwhelmed |

---

## 🔍 What Increases Stress?

1. **Backspace lots** → Editing/debugging
2. **Code errors appear** → Syntax errors detected
3. **Both together** → Maximum stress spike

## 🔄 What Decreases Stress?

- **Stable typing** → Minimal deletions
- **Time passing** → Natural decay ~2% per 5 seconds
- **After Vibe Break** → Resets to 0%
- **Manual reset** → Command "Reset Stress Meter"

---

## 🚀 Quick Start (30 seconds)

```
1. Press F5 in VS Code                    → Launch extension
2. Settings → "vibeCheck.autoPlayLoFi"    → Enable auto-play
3. Reload VS Code                         → Music starts next time
4. Done! 🎉
```

---

## ❓ FAQ

**Q: Does Vibe Check fix my code?**
A: No, it only monitors frustration. You still fix bugs manually.

**Q: Where do I see my stress level?**
A: Bottom right of VS Code (status bar) → emoji + percentage

**Q: Can I customize backspace tracking?**
A: Yes! Settings → `vibeCheck.backspaceThreshold` and `timeWindow`

**Q: What if I don't want auto-play Lo-Fi?**
A: Leave it unchecked in Settings, or uncheck it to disable.

**Q: How long is a Vibe Break?**
A: About 1 minute with meme rotation + music

**Q: Can I close Vibe Break early?**
A: Yes, click anywhere on the overlay to close immediately.

**Q: Does facial expression detection work?**
A: Not yet - it's a future feature requiring camera integration.

**Q: Where's the "Manage Extension" option?**
A: Right-click the Vibe Check extension in sidebar or activity bar.

---

## 📚 Full Documentation

- **Feature Explanations**: Read [FEATURES_EXPLAINED.md](FEATURES_EXPLAINED.md)
- **Step-by-Step Usage**: Read [HOW_TO_USE_FEATURES.md](HOW_TO_USE_FEATURES.md)  
- **API Reference**: Read [API_REFERENCE.md](API_REFERENCE.md)
- **Build Guide**: Read [BUILD_GUIDE.md](BUILD_GUIDE.md)

---

## 🎯 Feature Breakdown

### 1️⃣ Backspace Counter
Tracks how much you delete/edit → Reflects frustration level

### 2️⃣ Error Detector
Monitors syntax errors → Auto-detects when code breaks

### 3️⃣ Stress Meter
Real-time percentage (0-100%) → Shown in status bar with emoji

### 4️⃣ Vibe Break
Auto-trigger at 100% → Full-screen memes + music + break time

### 5️⃣ AI Mentor
Type messages → Get personalized encouragement + advice

### 6️⃣ Lo-Fi Player
🎵 Embedded music → Auto-play or manual trigger

### 7️⃣ Settings Panel
Adjust thresholds → Customizable tracking sensitivity

### 8️⃣ Facial Detection
NOT YET IMPLEMENTED → Future feature (stub ready)

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| Auto-play not working | Check box is enabled? Did you reload? Wait 1-2 sec on startup |
| Can't find settings | Cmd+Shift+P → "Settings", search "vibeCheck" |
| Stress always high | Enable auto-play Lo-Fi or take more breaks |
| Music cuts out | Close & reopen player tab |
| "Undefined publisher" error | Close extension, reopen (F5) |

---

## 💡 Pro Tips

1. **Enable auto-play Lo-Fi** → Better focus during long coding sessions
2. **Set lenient backspace threshold** → Avoid false stress alarms
3. **Check stress early** → Take breaks before 100% trigger
4. **Use AI Mentor** → Get personalized motivation
5. **Customize all settings** → Make it YOUR perfect setup

---

## 🎓 Understanding Stress Calculation

```
Total Stress = 
  (Backspace Count / Threshold) × 100% +
  (Error Count × Sensitivity) × weight +
  (Facial Expression × weight) [future]

Result: 0-100% → Shown in status bar 😊➜😐➜😕➜😠➜🤯
```

---

**Vibe Check: Monitor. Relax. Code Better.** 🧘‍♀️💜

Everything is working! Ready to launch with F5 🚀
