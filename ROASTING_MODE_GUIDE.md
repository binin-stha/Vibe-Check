# 🦆 Roasting Mode - Complete Integration Guide

## Overview

Vibe Check now features **Roasting Mode** - an AI-powered code roasting system integrated directly into the AI Mentor sidebar. Choose between supportive advice or code roasting from three distinct Duck personas.

## Features

### Two Modes

1. **💬 Advice Mode** (Default)
   - Get supportive, encouraging mentoring
   - Uses Google Gemini API
   - Casual, funny tone with humor
   - Perfect for learning and guidance

2. **🦆 Roast Mode**
   - Get your code roasted by an AI Duck
   - Three unique personas to choose from
   - Extracts corrected code suggestions
   - Uses OpenRouter API (free tier available)

### Three Roasting Personas

**Gen-Z Duck** 🤪
- Chill, contemporary vibes
- Uses modern slang and references
- Encouraging despite the roasting
- Best for: Lighthearted feedback

**Aggressive Motivator** 💪
- No-nonsense, direct feedback
- High-energy motivation
- Pushes you to improve
- Best for: Tough love approach

**Brain Rot Specialist** 🧠‍💫
- Chaotic, absurdist humor
- Maximum entertainment value
- Still provides constructive feedback
- Best for: Maximum laughs with substance

## Getting Started

### Step 1: Set Up OpenRouter API (Optional for Roasting)

To use Roasting Mode, you'll need an OpenRouter API key:

1. Visit [openrouter.ai](https://openrouter.ai)
2. Sign up (free tier available)
3. Go to API Keys and copy your key
4. Add to your environment variables:

```bash
export OPENROUTER_API_KEY="your_api_key_here"
```

**Note**: If you don't have an API key, roasting will fail gracefully with a helpful message.

### Step 2: Enable Vibe Check

1. Open VS Code
2. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
3. Search for "Vibe Check"
4. The AI Mentor sidebar should open on the right

### Step 3: Switch to Roasting Mode

1. In the AI Mentor sidebar, click the **🦆 Roast** button
2. A Duck Persona selector will appear
3. Choose your preferred persona:
   - 🤪 Gen-Z Duck
   - 💪 Aggressive Motivator
   - 🧠‍💫 Brain Rot Specialist

### Step 4: Get Your Code Roasted

**Option A: Paste Code in Chat**
```
1. Type or paste code in the message input
2. Click "Send"
3. Watch the duck work its magic! 🦆
```

**Option B: Analyze Current File**
```
1. Open any file in VS Code
2. Click "📊 Analyze" button
3. The current file will be roasted
4. Results appear in the chat
```

## How It Works

### Message Flow

```
You (write code) 
  ↓
AI Mentor (Roast Mode selected)
  ↓
OpenRouter API (with persona system prompt)
  ↓
RoastingEngine (parses response)
  ↓
You (see roast + vibe-fix code suggestions)
```

### What Happens Behind the Scenes

1. **Mode Detection**: Extension checks if you're in Roast Mode
2. **Persona Context**: System prompt includes selected persona's personality
3. **API Call**: OpenRouter receives code + persona-specific instructions
4. **Response Parsing**: RoastingEngine extracts the roast and any code blocks
5. **Display**: Results shown in chat with proper formatting

### Code Block Extraction

When the AI provides corrected code, it's automatically extracted from code blocks:

````
Input (AI Response):
```typescript
// Here's the fixed version:
const betterCode = () => {
  return "improved";
};
```

Output (Displayed as VibeFix):
```typescript
const betterCode = () => {
  return "improved";
};
```
````

## Configuration

### VS Code Settings

Access settings via `Cmd+,` (Mac) or `Ctrl+,` (Windows/Linux):

```json
{
  "vibeCheck.autoPlayLoFi": false,
  "vibeCheck.backspaceThreshold": 10,
  "vibeCheck.timeWindow": 15,
  "vibeCheck.errorSensitivity": 5
}
```

### Environment Variables

Required for Roasting Mode:
```bash
OPENROUTER_API_KEY=your_api_key_here
```

Optional for Advice Mode:
```bash
GEMINI_API_KEY=your_gemini_key_here
```

## Keyboard Shortcuts

| Action | Mac | Windows/Linux |
|--------|-----|---|
| Open AI Mentor | `Cmd+Shift+P` → Vibe Check | `Ctrl+Shift+P` → Vibe Check |
| Send Message | `Enter` | `Enter` |
| Analyze Code | Click button | Click button |
| Switch Mode | Click button | Click button |

## Tips & Tricks

### Getting Better Roasts

1. **Paste complete, runnable code** - Roasts work better with context
2. **Be specific** - Add comments about what you want roasted
3. **Try different personas** - Each has a unique style
4. **Use meaningful variable names** - Funnier roasts when code is clearer

### Combining Modes

1. Get advice in **Advice Mode**
2. Switch to **Roast Mode** for a different perspective
3. Both modes see your full chat history
4. Personas are independent - switch anytime

### API Efficiency

- OpenRouter offers **free tier** with popular models
- Both Advice and Roast modes can run simultaneously
- No rate limiting on personal use
- Messages are processed immediately

## Troubleshooting

### Issue: "No Duck Persona Selector"

**Solution**: Make sure you've clicked the **🦆 Roast** button first. The selector only appears in Roast Mode.

### Issue: Roasting Returns Error

**Solution**: Check that:
1. OPENROUTER_API_KEY is set in environment
2. Your key is valid (test at openrouter.ai)
3. You have API credits (free tier available)
4. Network connection is working

### Issue: No Response from Roasting

**Solution**: 
1. Check VS Code output panel for errors
2. Verify API key format
3. Try a simpler code snippet
4. Reload window: `Cmd+Shift+P` → Developer: Reload Window

### Issue: Advice Mode Stopped Working

**Solution**: 
1. Ensure you're in **💬 Advice Mode** (not Roast)
2. Check GEMINI_API_KEY if using custom key
3. Reload extension and try again

## API Details

### OpenRouter (Roasting)

**Models Used**: Free tier includes:
- Claude (various versions)
- Llama
- Mistral
- GPT-3.5

**Rate Limit**: Depends on free tier status
**Cost**: $0.01-$0.02 per roasting on free tier

### Google Gemini (Advice)

**Models Used**: gemini-1.5-flash
**Rate Limit**: Free tier included
**Cost**: $0 for free tier

## Privacy & Security

- Code is sent to OpenRouter API for processing
- **Never** send sensitive credentials in code
- All communication is encrypted (HTTPS)
- Data is processed according to OpenRouter privacy policy
- Keep API keys secure (don't commit to git)

## Examples

### Example 1: Gen-Z Duck

```
Input Code:
function calculateSum(a, b) {
    var result = a + b;
    return result;
}

Gen-Z Duck Roast:
"Yo, this function is giving very 'I just learned JavaScript' energy 💀
Your var syntax is literally from 2015 bro. Use const/let. Also the extra
variable is kinda mid when you could just return a + b directly. But I fw the vibes!"

VibeFix:
const calculateSum = (a, b) => a + b;
```

### Example 2: Aggressive Motivator

```
Input Code:
let count = 0;
for (let i = 0; i < array.length; i++) {
    count++;
}

Aggressive Motivator:
"Stop right there! That's a O(n) operation buried in your loop. This is lazy coding.
Use array.length directly. Every millisecond counts in production, soldier!"

VibeFix:
const count = array.length;
```

## Advanced: Custom Setup

### Running Roasting Server Locally

For enterprise setups, you can:
1. Host your own AI inference server
2. Modify RoastingEngine to point to custom endpoint
3. Maintain full code privacy

See [RoastingEngine API documentation](./src/roastingEngine.ts) for details.

## Support & Feedback

Issues or suggestions? The roasting system is built to be:
- **Extensible**: Easy to add new personas
- **Reliable**: Error handling for all scenarios
- **Fun**: Because coding should be enjoyable!

---

**Made with 💜 by the Vibe Check team**

*Your code. Your vibes. Your duck.* 🦆
