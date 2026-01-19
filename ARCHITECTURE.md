# Vibe Check - Architecture Documentation

## System Overview

```
┌─────────────────────────────────────────────────────────┐
│         VS Code Extension Context                       │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │              Extension Activation                  │ │
│  │  activationEvents: ["onStartupFinished"]          │ │
│  └────────────────────────────────────────────────────┘ │
│                          │                               │
│                          ▼                               │
│  ┌────────────────────────────────────────────────────┐ │
│  │    FrustrationTracker                              │ │
│  │    ─────────────────────────                      │ │
│  │  • Monitors backspace frequency                   │ │
│  │  • Tracks syntax errors                           │ │
│  │  • Calculates stress level (0-100%)               │ │
│  │  • Emits: onStressChange events                   │ │
│  └────────────────────────────────────────────────────┘ │
│         ▲              │              ▼                 │
│         │              │              │                 │
│    User   Input   Stress    Updates  UI Components      │
│    Editing        Level                                 │
│         │              │              │                 │
│  ┌──────┴──────┬───────┴────────┬────┴──────────────┐  │
│  │             │                │                   │  │
│  ▼             ▼                ▼                   ▼  │
│ ┌──────┐   ┌──────────┐    ┌──────────┐    ┌────────┐ │
│ │ AI   │   │  Status  │    │   Vibe   │    │  Stress│ │
│ │Mentor│   │   Bar    │    │  Break   │    │  Decay │ │
│ │Chat  │   │Indicator │    │ Overlay  │    │ Interval│
│ │      │   │          │    │          │    │        │ │
│ └──────┘   └──────────┘    └──────────┘    └────────┘ │
│   (Left      (Bottom       (Full-Screen    (Background │
│   Sidebar)    Right)       Modal)           Timer)     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Component Architecture

### 1. Extension Core (`extension.ts`)

**Responsibility**: Orchestrate all components

```typescript
activate(context: ExtensionContext) {
  // Initialize components
  frustrationTracker = new FrustrationTracker()
  vibeBreakManager = new VibeBreakManager(context.extensionUri)
  statusBarManager = new StatusBarManager()
  aiMentorProvider = new AIMentorProvider(context.extensionUri)

  // Register providers
  registerWebviewViewProvider(AIMentorProvider.viewType)

  // Setup event listeners
  frustrationTracker.onStressChange((level) => {
    updateUI(level)
    if (level >= 100) triggerVibeBreak()
  })

  // Register commands
  registerCommand('vibe-check.openVibeBreak')
  registerCommand('vibe-check.resetStress')

  // Start auto-decay loop
  setInterval(() => decreaseStress(2), 5000)
}
```

**Lifecycle**:
1. Extension activates on startup
2. All components initialize
3. Event listeners attached
4. Commands registered
5. Decay loop starts
6. Ready for user input

### 2. Frustration Tracker (`frustrationTracker.ts`)

**Responsibility**: Monitor and calculate frustration metrics

```
Input Events (from VS Code)
        │
        ▼
┌──────────────────────┐
│ Text Change Events   │
├──────────────────────┤
│ • Deletions detected │
│ • Timestamp recorded │
│ • Window calculated  │
└──────────────────────┘
        │
        ▼
┌──────────────────────┐
│ Backspace Counter    │
├──────────────────────┤
│ • >10 in 15s?        │
│ → +15 stress         │
└──────────────────────┘
        │
        ▼
┌──────────────────────┐
│ Diagnostic Listener  │
├──────────────────────┤
│ • Error count change?│
│ → +5 per new error   │
└──────────────────────┘
        │
        ▼
┌──────────────────────┐
│ Stress Calculator    │
├──────────────────────┤
│ Clamp to [0, 100]    │
│ Emit onStressChange  │
└──────────────────────┘
```

**Data Structure**:
```typescript
// Backspace log: circular buffer of recent timestamps
private backspaceLog: number[] = []
// Tracking window: 15 seconds
private trackingWindow = 15000 // ms

// Current state
private stressLevel = 0
private syntaxErrorCount = 0

// Event emitter for stress changes
private onStressChangeEmitter = new vscode.EventEmitter<number>()
```

**Key Methods**:
- `recordBackspace(count)`: Log deletion and check threshold
- `increaseStress(amount)`: Add stress points
- `decreaseStress(amount)`: Remove stress points
- `getStressLevel()`: Return current level
- `resetStress()`: Clear all metrics

### 3. Vibe Break Manager (`vibeBreakManager.ts`)

**Responsibility**: Create and manage full-screen wellness overlay

```
Trigger Event (stress >= 100%)
        │
        ▼
┌──────────────────────────────┐
│ Create WebviewPanel          │
├──────────────────────────────┤
│ • viewType: 'vibeBreak'      │
│ • viewColumn: ViewColumn.One │
│ • enableScripts: true        │
└──────────────────────────────┘
        │
        ▼
┌──────────────────────────────┐
│ Inject HTML Content          │
├──────────────────────────────┤
│ • Glassmorphic background    │
│ • Meme container             │
│ • Embedded lo-fi player      │
│ • CSS animations             │
└──────────────────────────────┘
        │
        ▼
┌──────────────────────────────┐
│ Start Session (10 cycles)    │
├──────────────────────────────┤
│ Every 3s:                    │
│ • Rotate to next meme        │
│ • Post message to WebView    │
│ • Update emoji & text        │
└──────────────────────────────┘
        │
        ▼
┌──────────────────────────────┐
│ WebView Lifecycle            │
├──────────────────────────────┤
│ • User presses ESC: dismiss  │
│ • 30s timeout: auto-close    │
│ • Panel disposed             │
└──────────────────────────────┘
```

**Meme Rotation Algorithm**:
```typescript
memes = [ { emoji, text }, { emoji, text }, ... ]
memeIndex = 0

startVibeSession() {
  let rotation = 0
  interval = setInterval(() => {
    rotation++
    if (rotation > 10) {
      clearInterval(interval)
      vibePanel.dispose()
    } else {
      memeIndex = (memeIndex + 1) % memes.length
      postMessage({ command: 'updateMeme', meme: memes[memeIndex] })
    }
  }, 3000)
}
```

### 4. AI Mentor Provider (`aiMentor.ts`)

**Responsibility**: Sidebar chat interface with AI support

```
User Input (Chat Message)
        │
        ▼
┌──────────────────────────────┐
│ WebviewView Handler          │
├──────────────────────────────┤
│ resolveWebviewView()         │
│ • Setup HTML content         │
│ • Attach message listener    │
└──────────────────────────────┘
        │
        ▼
┌──────────────────────────────┐
│ Message Processing           │
├──────────────────────────────┤
│ • Chat message received      │
│ • Add to history             │
│ • Send to AI or fallback     │
└──────────────────────────────┘
        │
        ▼
    ┌───┴───┐
    │       │
    ▼       ▼
┌───────┐ ┌──────────────────┐
│ Has   │ │ No API Key       │
│ API   │ │ (Demo Mode)      │
│ Key?  │ │ Random response  │
└───────┘ └──────────────────┘
    │
    ▼
┌──────────────────────────────┐
│ Call Gemini API              │
├──────────────────────────────┤
│ • Send to generativelanguage │
│ • Include system prompt      │
│ • Extract text response      │
└──────────────────────────────┘
    │
    ▼
┌──────────────────────────────┐
│ Post Response to Chat UI     │
├──────────────────────────────┤
│ • Display in message history │
│ • Add to conversation store  │
│ • Auto-scroll to latest      │
└──────────────────────────────┘
```

**API Call Structure**:
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={apiKey}

Body:
{
  "contents": [
    {
      "parts": [
        {
          "text": "You are a supportive coding mentor. User: {message}"
        }
      ]
    }
  ]
}

Response:
{
  "candidates": [
    {
      "content": {
        "parts": [
          { "text": "Response text here..." }
        ]
      }
    }
  ]
}
```

### 5. Status Bar Manager (`statusBar.ts`)

**Responsibility**: Real-time vibe indicator at bottom-right

```
Stress Level Change Event
        │
        ▼
┌──────────────────────────────┐
│ Calculate Vibe Score         │
├──────────────────────────────┤
│ vibeScore = 100 - stressLevel │
└──────────────────────────────┘
        │
        ▼
┌──────────────────────────────┐
│ Select Emoji                 │
├──────────────────────────────┤
│ 90-100% → 😎                 │
│ 75-89%  → 😊                 │
│ 50-74%  → 😐                 │
│ 25-49%  → 😰                 │
│ 0-24%   → 😱                 │
└──────────────────────────────┘
        │
        ▼
┌──────────────────────────────┐
│ Update Status Bar Item       │
├──────────────────────────────┤
│ • Text: "{emoji} Vibe: XX%"  │
│ • Tooltip: Full description  │
│ • Background: Theme color    │
└──────────────────────────────┘
```

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                  User Coding Session                    │
└─────────────────────────────────────────────────────────┘
                          │
                ┌─────────┴──────────┐
                │                    │
                ▼                    ▼
        ┌──────────────┐     ┌───────────────┐
        │   Backspace  │     │ Syntax Error  │
        │   Detected   │     │   Detected    │
        └──────────────┘     └───────────────┘
                │                    │
                └─────────┬──────────┘
                          │
                          ▼
        ┌─────────────────────────────────┐
        │  FrustrationTracker.recordEvent()│
        │  └─ Update stress level          │
        │  └─ Emit onStressChange event    │
        └─────────────────────────────────┘
                          │
                          ▼
        ┌─────────────────────────────────┐
        │  extension.ts listens to event   │
        └─────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┬──────────────┐
        │                 │                 │              │
        ▼                 ▼                 ▼              ▼
    ┌────────┐      ┌──────────┐    ┌─────────────┐   ┌────────┐
    │ Update │      │ Update   │    │ If >= 100%: │   │ Notify │
    │ Status │      │ AI       │    │ Trigger     │   │ Decay  │
    │ Bar    │      │ Mentor   │    │ Vibe Break  │   │ Loop   │
    │        │      │ with     │    │             │   │ (-2%)  │
    │ 🟢→🔴 │      │ Support  │    │             │   │        │
    └────────┘      └──────────┘    └─────────────┘   └────────┘
                                            │
                                            ▼
                                    ┌──────────────┐
                                    │ Full-Screen  │
                                    │ Vibe Break   │
                                    │              │
                                    │ • Meme       │
                                    │ • Lo-Fi      │
                                    │ • Reset to 0%│
                                    └──────────────┘
```

## Event Flow

```
VS Code Events                Vibe Check Processing
───────────────────────────────────────────────────

onDidChangeTextDocument ──→ FrustrationTracker.recordBackspace()
                                    │
                                    ▼
                            Check backspace threshold
                                    │
                    ┌───────────────┴───────────────┐
                    │ No                            │ Yes
                    ▼                               ▼
                [Do nothing]                increaseStress(15)
                                                    │
                                                    ▼
                                        onStressChange event

onDidChangeDiagnostics ──→ FrustrationTracker.syntaxErrorHandler()
                                    │
                                    ▼
                            Compare error counts
                                    │
                    ┌───────────────┴───────────────┐
                    │ No new errors                │ New errors
                    ▼                               ▼
                [Do nothing]            increaseStress(errors × 5)
                                                    │
                                                    ▼
                                        onStressChange event

onStressChange ──→ extension.ts listener
                            │
            ┌───────────────┼───────────────┬──────────────┐
            │               │               │              │
            ▼               ▼               ▼              ▼
        StatusBar.     AIMentor.update()  vibeBreakManager  (Every 5s)
        updateVibeScore()                showVibeBreak()    decreaseStress(2)
```

## State Management

### FrustrationTracker State
```typescript
{
  backspaceLog: [timestamp1, timestamp2, ...],  // Recent deletions
  syntaxErrorCount: 5,                           // Current error count
  stressLevel: 45,                               // 0-100%
  trackingWindow: 15000                          // ms window
}
```

### AIMentor State
```typescript
{
  chatHistory: [
    { role: 'user', content: 'Why is my code broken?', timestamp },
    { role: 'assistant', content: 'Let me help...', timestamp },
    ...
  ],
  apiKey: 'your-gemini-key',
  view: WebviewView | undefined
}
```

### VibeBreakManager State
```typescript
{
  vibePanel: WebviewPanel | undefined,
  memeIndex: 3,                 // Current meme
  memes: [                      // Full meme library
    { emoji: '😤', text: '...' },
    ...
  ]
}
```

### StatusBarManager State
```typescript
{
  statusBarItem: StatusBarItem,
  currentVibeScore: 75
}
```

## Extension Manifest Contribution Points

```json
{
  "contributes": {
    "commands": [
      { "command": "vibe-check.openVibeBreak", "title": "Take a Vibe Break" },
      { "command": "vibe-check.resetStress", "title": "Reset Stress Meter" }
    ],
    "views": {
      "vibe-check-container": [
        { "id": "vibe-check.aiMentor", "name": "Vibe Mentor", "type": "webview" }
      ]
    },
    "viewsContainers": {
      "activitybar": [
        { "id": "vibe-check-container", "title": "Vibe Check", "icon": "$(smiley)" }
      ]
    }
  }
}
```

## Performance Considerations

### Memory Management
- Backspace log uses sliding window (max 100 entries)
- Message history stored in memory (consider pagination for large chats)
- WebView disposed on close to free resources

### CPU Usage
- Event debouncing on text changes
- Decay loop runs every 5 seconds (negligible cost)
- API calls are async and don't block UI

### Network
- Gemini API calls are cached where possible
- Demo mode uses no network
- Local fallback responses for poor connectivity

---

**This architecture ensures Vibe Check remains lightweight, responsive, and user-friendly while providing powerful wellness monitoring features.** 🧘‍♀️✨
