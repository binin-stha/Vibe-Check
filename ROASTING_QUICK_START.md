# 🚀 Quick Start - Roasting Mode (3 Minutes)

## In 3 Simple Steps:

### Step 1️⃣: Get Your API Key (2 min)
```bash
# Visit this link in your browser:
https://openrouter.ai/

# Sign up (free), click API Keys, copy your key, then:
export OPENROUTER_API_KEY="sk-or-xxx-xxxxx"

# On Mac, add to ~/.zshrc or ~/.bash_profile:
echo 'export OPENROUTER_API_KEY="your-key-here"' >> ~/.zshrc
source ~/.zshrc
```

### Step 2️⃣: Open Vibe Check (1 min)
```
Cmd+Shift+P → Type "Vibe Check" → Hit Enter
```

The AI Mentor sidebar appears on the right! ➡️

### Step 3️⃣: Select Roasting Mode (30 sec)
```
1. Click the "🦆 Roast" button (top of sidebar)
2. Pick your duck persona:
   🤪 Gen-Z Duck (chill vibes)
   💪 Aggressive Motivator (no mercy)
   🧠‍💫 Brain Rot (maximum chaos)
3. Paste code in the chat
4. Click "Send"
5. Watch the roast appear! 🔥
```

## That's It!

You now have AI code roasting in your VS Code. 

**First-time users**: Try the Gen-Z Duck persona - it's the friendliest! 😄

## Quick Tips

| Want to... | Do this |
|-----------|--------|
| Switch personas | Click the dropdown in Roast Mode |
| Go back to advice | Click "💬 Advice" button |
| Analyze file | Click "📊 Analyze" button |
| See full guide | Open `ROASTING_MODE_GUIDE.md` |

## Troubleshooting (30 seconds)

**Issue**: "Roasting returned an error"

**Fix**:
```bash
# Make sure API key is set:
echo $OPENROUTER_API_KEY

# If empty, set it:
export OPENROUTER_API_KEY="your-key"

# Reload VS Code:
Cmd+Shift+P → "Developer: Reload Window"
```

## Example Roasts

### Your Code:
```javascript
function add(a, b) {
    let result = a + b;
    return result;
}
```

### Gen-Z Duck Says:
> "bestie, this is giving *very* early-2020s energy 💀 that let/var/const situation?? oop. and why are you even declaring result when you could just return a + b??? i'm concerned fr fr but we love a beginner's spirit 🥺"

### Aggressive Motivator Says:
> "UNACCEPTABLE! You're wasting memory and cycles! Arrow functions. Direct return. NO EXCUSES! This is a WARRIOR's code, not a tourist's!"

### Brain Rot Says:
> "HUH?? add() is just vibes fr.. return a + b is the move but WAIT result be hittin different... bro really said let result.. homie cooked 💀💀 *sounds of confused screaming*"

---

## Environment Variables Explained

**OPENROUTER_API_KEY** = Your unique API key from openrouter.ai

```bash
# Never commit this to git!
# Add to .gitignore
echo "OPENROUTER_API_KEY" >> .gitignore

# Never share or post online
# It's like your password to the API
```

## API Costs

- **Free Tier**: ~$0-$5/month for casual use
- **Typical Roast**: $0.01-$0.05
- **First-time**: Free credits to test

Start free at: https://openrouter.ai/

---

**Ready to roast?** 🦆

Go ahead - your code awaits judgment! 🔥
