# Vibe Check - Features Deep Dive

## 1. Real-Time Frustration Tracking 📊

### Backspace Frequency Detection
- **How it works**: Monitors all text deletion events in the editor
- **Threshold**: >10 backspaces within a 15-second window
- **Impact**: +15 stress points when threshold is exceeded
- **Why it matters**: Rapid backspacing often indicates code confusion or frustration

### Syntax Error Monitoring
- **How it works**: Listens to VS Code's diagnostics system
- **Detection**: Identifies new compilation/syntax errors in real-time
- **Impact**: +5 stress per new error
- **Why it matters**: Code errors are a primary source of developer frustration

### Stress Level Calculation
```
Total Stress = Base Stress + Backspace Stress + Error Stress - Natural Decay
- Base Stress: Starts at 0%
- Max: 100% (triggers Vibe Break)
- Auto-decay: -2% every 5 seconds
```

## 2. Vibe Break Overlay 🎉

### Full-Screen Immersive Experience
- **Trigger**: Automatic when stress reaches 100%
- **Size**: Full viewport coverage
- **Dismissal**: Auto-closes after meme rotation cycle (10 iterations) or press ESC

### Meme Gallery Features
- **Rotating System**: 8 unique, encouraging memes
- **Rotation Speed**: Changes every 3 seconds
- **Visual Design**: 
  - Large emoji (5em font)
  - Motivational text
  - Bounce animations
  - Color-coded messaging

### Current Meme Library
1. 😤 "Even bugs have bugs!" - Relatability
2. 🎉 "You're doing great, keep coding!" - Encouragement
3. 🧘 "Breathe... the code will still be there." - Perspective
4. 🚀 "Your bug is just a feature waiting to happen!" - Reframing
5. 💜 "Take a break, you deserve it!" - Self-care
6. 🎵 "Lo-fi beats and chill vibes incoming..." - Transition
7. 🌿 "Green screen = green vibes" - Nature reference
8. ⭐ "You're a star developer, stressed star!" - Affirmation

### Embedded Lo-Fi Audio
- **Source**: YouTube embedded player
- **Stream**: 24/7 Lo-Fi hip-hop beats
- **Autoplay**: Enabled for immersive experience
- **Controls**: Minimalist UI (no progress bar, muted controls)
- **Loop**: Continuous throughout Vibe Break

### Background Animation System
- **Floating Elements**: Two CSS animated orbs
- **Colors**: Purple and green gradients
- **Movement**: Smooth float animations (8-12s cycles)
- **Blur Effect**: 80-100px gaussian blur for zen aesthetic

## 3. AI Mentor Sidebar 💬

### Chat Interface
- **Location**: VS Code sidebar (Activity Bar)
- **Always Available**: Quick access to AI support
- **Message History**: Maintains conversation context
- **Responsive Design**: Adapts to sidebar width

### Message Types
1. **User Messages**: Right-aligned, purple-tinted
2. **Assistant Messages**: Left-aligned, green-tinted
3. **Auto Messages**: System-generated based on stress level

### AI Capabilities

#### Stress-Aware Responses
- **High Stress** (>80%): "Whoa there! Your stress meter is climbing!"
- **Medium Stress** (>50%): "I sense some tension!"
- **Low Stress** (>0%): "Smooth coding vibes!"
- **Relaxed** (0%): No auto-message

#### Code Analysis Feature
- **Trigger**: Click "📊 Analyze" button
- **Action**: Reads active editor content
- **Analysis**: AI reviews code and provides feedback
- **Tone**: Funny, low-pressure, supportive

#### Demo Mode
Works without API key using witty fallback responses:
- "Your stress levels are going UP, but your code vibes are DOWN! Keep breathing! 🌿"
- "Errors are just your code's way of saying hi! No worries, you got this! 💜"
- "That semicolon forgot to show up? Classic bug move. You'll fix it in seconds! ⚡"

### API Integration
- **Provider**: Google Gemini 1.5 Flash
- **Model**: Latest generative AI
- **Input**: User messages + code context
- **Output**: Natural language advice with humor

### Customization
- Change system prompt for different personality
- Adjust response length preferences
- Modify fallback responses

## 4. Status Bar Vibe Score 📍

### Visual Indicator
- **Position**: Bottom-right of VS Code
- **Always Visible**: Persistent monitoring
- **Click Action**: Reset stress meter

### Vibe Score Display
```
😎 Vibe: 95%  (90-100%) - You're crushing it!
😊 Vibe: 75%  (75-89%)  - Smooth sailing
😐 Vibe: 50%  (50-74%)  - Some tension
😰 Vibe: 25%  (25-49%)  - Getting stressed
😱 Vibe: 5%   (0-24%)   - Critical stress
```

### Color Coding
- **Green** (>50%): Calm and productive
- **Red** (<50%): Stressed or overwhelmed
- **Smooth Transitions**: Color changes animate gradually

### Interactivity
- **Click to Reset**: Instantly set stress to 0%
- **Tooltip**: Shows current vibe score percentage
- **Accessibility**: Large touch target for easy clicking

## 5. Auto-Relaxation System 🧘

### Natural Stress Decay
- **Frequency**: Every 5 seconds
- **Decay Rate**: -2% per cycle
- **Duration**: Continuous while extension is active
- **Minimum**: Can't go below 0%

### How It Works
```
Time 0s:   Stress = 50%
Time 5s:   Stress = 48% (50 - 2)
Time 10s:  Stress = 46% (48 - 2)
Time 15s:  Stress = 44% (46 - 2)
...
Time 125s: Stress = 0% (reached minimum)
```

### Why Decay Matters
- Rewards users who take breaks
- Encourages sustainable coding practices
- Prevents stress from permanently high
- Natural "cool-down" period

### Interaction with Vibe Break
- Vibe Break is triggered at 100%
- Upon completion, stress resets to 0%
- Auto-decay continues during break
- Smooth transition back to coding

## 6. Command Palette Integration 🎮

### Available Commands

#### Take a Vibe Break
- **Command**: `Vibe Check: Take a Vibe Break`
- **Trigger**: Manual command or stress threshold
- **Effect**: Shows overlay immediately
- **Use Case**: Proactive wellness break

#### Reset Stress Meter
- **Command**: `Vibe Check: Reset Stress Meter`
- **Trigger**: Command palette or status bar click
- **Effect**: Sets stress to 0%, shows confirmation
- **Use Case**: Quick recovery from frustration spike

### Quick Access
1. Press Cmd+Shift+P (macOS) or Ctrl+Shift+P (Windows/Linux)
2. Type "Vibe"
3. Select desired command

## 7. Cyber-Zen Aesthetic 🎨

### Color System
```
Primary Purples:
  #1a0033  - Deep background
  #2d004d  - Panel backgrounds
  #a82be2  - Highlights and glows

Accent Green:
  #22b14c  - Call-to-action
  #1f9640  - Hover states

Neutrals:
  #e0e0e0  - Primary text
  rgba(x,x,x,0.3-0.6) - Transparencies
```

### Design Elements

#### Glassmorphism
- 10px gaussian blur on backgrounds
- Semi-transparent colors (0.1-0.6 opacity)
- Dark mode optimized

#### Typography
- System font stack for performance
- 0.9-1.8em range for hierarchy
- Font weight: 400-700

#### Spacing
- 12px baseline grid
- 15-50px border-radius for rounded corners
- Consistent padding/margins

#### Animations
- Smooth transitions (0.2-0.5s)
- Ease-in-out for natural feel
- Bounce, float, and slide keyframes
- GPU-optimized transforms

## 8. Configuration & Customization 🔧

### Available Settings
```json
{
  "vibe-check.geminiApiKey": "string",
  "vibe-check.stressThreshold": 100,
  "vibe-check.backspaceThreshold": 10,
  "vibe-check.trackingWindow": 15000,
  "vibe-check.enableAutoMessages": true,
  "vibe-check.stressDecayRate": 2,
  "vibe-check.stressDecayInterval": 5000
}
```

### Custom Modifications
Users can fork and modify:
- Meme library (add company memes, personalization)
- AI system prompt (change personality)
- Color scheme (match company branding)
- Sound/music (add company anthem)

## 9. Performance & Optimization ⚡

### Efficient Monitoring
- Event debouncing for text changes
- Timestamp-based backspace tracking
- Memory-efficient circular buffer
- Zero CPU when idle

### WebView Optimization
- HTML strings compiled at startup
- CSS included inline (no external requests)
- Message passing instead of DOM queries
- Efficient canvas animations

### API Optimization
- Request caching to reduce calls
- Connection pooling for Gemini API
- Demo fallback reduces API quota usage

## 10. Accessibility ♿

### Keyboard Navigation
- All features accessible via Command Palette
- Tab navigation through chat interface
- Escape key to dismiss overlays

### Color Contrast
- WCAG AA compliant text contrast
- Non-color-based status indicators (emoji)
- Clear visual hierarchy

### Screen Reader Support
- Semantic HTML in WebViews
- ARIA labels on interactive elements
- Alt text for meme descriptions

---

**Vibe Check is designed for developers, by developers. Every feature exists to improve your coding experience and mental health.** 💜✨
