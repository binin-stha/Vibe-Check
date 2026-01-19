# API Reference - Vibe Check Extension

## 📡 Extension Commands

### Public Commands (Accessible via Command Palette)

#### `vibecheck.openVibeBreak`
Triggers the full-screen Vibe Break overlay immediately.

**Activation:**
- Command Palette: `Cmd+Shift+P` → type "Vibe Break"
- Automatic: When frustration reaches 100%

**Returns:** `Thenable<void>`

**Usage Example:**
```bash
# In terminal
code --eval-file script.js
# In script:
vscode.commands.executeCommand('vibecheck.openVibeBreak')
```

---

#### `vibecheck.resetStress`
Manually resets frustration meter to 0%.

**Returns:** `Thenable<void>`

**Example:**
```bash
Cmd+Shift+P → "Reset Stress"
```

---

#### `vibecheck.openManagement`
Opens the comprehensive Management Panel as an editor tab.

**Tab Contents:**
- Audio settings (Lo-Fi volume, auto-play toggle)
- Detection configuration (syntax error threshold, facial sensitivity)
- Response settings (Vibe Break duration, meme rotation speed)
- AI configuration (Gemini API key, response style)

**Returns:** `Thenable<void>`

---

#### `vibecheck.openLoFi`
Opens embedded YouTube Lo-Fi player in new tab.

**Player Features:**
- Continuous background playback
- Manual pause/resume
- Auto-play on open (if enabled in settings)

**Returns:** `Thenable<void>`

---

#### `vibecheck.startCamera`
Begins facial expression monitoring.

**Requirements:**
- WebView with camera permissions
- Browser-based environment

**Returns:** `Thenable<void>`

**Notes:** Currently stub - requires WebView camera component

---

#### `vibecheck.stopCamera`
Stops facial expression monitoring.

**Returns:** `Thenable<void>`

---

### Internal Commands (Extension Development)

```
vibecheck._updateSettings    - Internal: refresh settings
vibecheck._checkDiagnostics  - Internal: syntax error check
vibecheck._decayStress       - Internal: apply decay every 5s
```

---

## 🎯 Stress Calculation System

### Weighted Formula

```
Total Stress = (Backspace Stress × 0.40) + 
               (Syntax Stress × 0.30) + 
               (Facial Stress × 0.30)
```

### Component Breakdown

**1. Backspace Stress (40% weight)**
- Triggered by: `TextEdit` events in active editor
- Calculation:
  ```
  backspace_count = number of backspace deletions in time window
  stress = min(100, (backspace_count / backspaceThreshold) × 100)
  ```
- Default threshold: 10 backspaces per 20-second window
- Range: 0-100%

**2. Syntax Error Stress (30% weight)**
- Triggered by: VS Code diagnostics API
- Calculation:
  ```
  error_spike = (current_errors > previous_errors + threshold) ? 30 : 0
  syntax_stress = error_spike + (current_errors × 2)
  stress = min(100, syntax_stress)
  ```
- Spike bonus: +30 if errors increase suddenly
- Default error threshold: 3 new errors
- Range: 0-100%

**3. Facial Expression Stress (30% weight)**
- Triggered by: Camera WebView module
- Calculation:
  ```
  stress = emotion_confidence × 100
  ```
- Detects: Frown, grimace, closed eyes
- Range: 0-100%

### Decay System

Every 5 seconds of inactivity:
```
new_stress = current_stress × (1 - decay_rate)
```

Default decay rate: 2% per 5 seconds
Configurable range: 1-5%

---

## 📊 Events & Listeners

### EventEmitter Pattern

All modules use VS Code's `EventEmitter`:

```typescript
const emitter = new vscode.EventEmitter<T>();
export const onStressChange = emitter.event;

// Trigger: emitter.fire(newValue);
```

### Global Events

#### `frustrationTracker.onStressChange`
Fired whenever total stress changes.

**Event Data:**
```typescript
interface StressChangeEvent {
  value: number;           // 0-100
  component: 'backspace' | 'syntax' | 'facial' | 'decay';
  timestamp: number;
}
```

**Listener:**
```typescript
frustrationTracker.onStressChange(event => {
  console.log(`Stress: ${event.value}% (${event.component})`);
});
```

---

#### `syntaxErrorMonitor.onErrorChange`
Fired when syntax errors increase significantly.

**Event Data:**
```typescript
interface SyntaxMetrics {
  errorCount: number;
  warningCount: number;
  errorSpike: boolean;      // true if sudden increase
  stressLevel: number;      // 0-100
}
```

---

#### `facialExpressionDetector.onExpressionChange`
Fired when facial expression detected.

**Event Data:**
```typescript
interface ExpressionData {
  emotion: 'neutral' | 'happy' | 'sad' | 'angry' | 'confused';
  confidence: number;       // 0-1
  stressLevel: number;      // 0-100
  timestamp: number;
}
```

---

#### `settingsManager.onSettingsChange`
Fired when user adjusts any setting slider.

**Event Data:**
```typescript
interface SettingsState {
  backspaceThreshold: number;
  decayRate: number;
  errorSensitivity: number;
  viveBreakDuration: number;
  memeRotationSpeed: number;
  facialSensitivity: number;
}
```

---

## 💾 Persistent Storage API

### Global State (Extension Scope)

```typescript
// Store
context.globalState.update('vibecheck.lastStress', 75);

// Retrieve
const lastStress = context.globalState.get<number>('vibecheck.lastStress');

// Keys used by Vibe Check:
'vibecheck.stressLevel'       // Current stress (0-100)
'vibecheck.sessionStats'      // Daily statistics
'vibecheck.userSettings'      // User configurations
'vibecheck.geminiApiKey'      // API credentials (optional)
```

### WebView Storage (Browser)

For data that needs to persist in WebView panels:

```typescript
// In WebView HTML/JS
localStorage.setItem('vibecheck.theme', 'dark');
const theme = localStorage.getItem('vibecheck.theme');

// Keys:
'vibecheck.lofiVolume'        // Lo-Fi player volume
'vibecheck.uiTheme'           // UI theme preference
'vibecheck.panelState'        // Panel minimized/maximized
```

---

## 🌐 WebView Integration API

### Creating a WebView Panel

```typescript
const panel = vscode.window.createWebviewPanel(
  'vibecheck.customPanel',
  'Custom Panel',
  vscode.ViewColumn.Beside,
  {
    enableScripts: true,
    enableForms: true,
    localResourceRoots: [extensionUri]
  }
);

panel.webview.html = getHtmlContent();
```

### PostMessage Communication

**Backend → Frontend:**
```typescript
// In extension.ts
panel.webview.postMessage({
  command: 'updateStress',
  value: 75
});
```

**Frontend → Backend:**
```typescript
// In HTML/JS
vscode.postMessage({
  command: 'stressUpdate',
  data: { percentage: 75 }
});

// In extension.ts listener
panel.webview.onDidReceiveMessage(msg => {
  if (msg.command === 'stressUpdate') {
    frustrationTracker.updateManual(msg.data.percentage);
  }
});
```

---

## 🤖 AI Mentor API

### Gemini Integration

```typescript
// Initialize
const aiMentor = new AIMentor(apiKey);

// Get response
const response = await aiMentor.getAdvice({
  currentStress: 85,
  sessionDuration: 120,  // minutes
  codeContext: 'TypeScript'
});

// Response format
{
  message: "Take a 5-minute break...",
  actionable: true,
  suggestions: ["Walk", "Stretch", "Music"]
}
```

### Fallback Demo Mode

If API key not provided:
```typescript
// Automatic fallback to demo responses
const demoResponses = [
  "Your code will compile... eventually! 😄",
  "Remember: rubber ducks understand JavaScript too 🦆",
  // ... more motivational quotes
];
```

---

## ⚙️ Settings Manager API

### Available Settings

```typescript
interface VibeCheckSettings {
  // Stress tracking
  backspaceThreshold: number;           // 5-20, default: 10
  windowSize: number;                   // 5-30 seconds
  decayRate: number;                    // 1-5%, default: 2%
  
  // Syntax detection
  errorSensitivity: number;             // 1-10, default: 5
  errorThreshold: number;               // 1-5 errors
  
  // Facial detection
  facialSensitivity: number;            // 1-10, default: 5
  minFacialConfidence: number;          // 0.5-1.0
  
  // Vibe Break
  viveBreakDuration: number;            // 5-60 seconds
  autoTriggerAt: number;                // 80-100%, default: 100
  
  // Audio
  enableLoFi: boolean;                  // default: true
  lofiVolume: number;                   // 0-100%
  autoPlayLofi: boolean;                // default: false
}
```

### Reading Settings

```typescript
const settings = vscode.workspace.getConfiguration('vibecheck');
const backspaceThreshold = settings.get<number>('backspaceThreshold', 10);
```

### Writing Settings

```typescript
settings.update('backspaceThreshold', 15, 
  vscode.ConfigurationTarget.Global
);
```

---

## 📈 Status Bar Item API

### Component

```typescript
const statusBar = vscode.window.createStatusBarItem(
  vscode.StatusBarAlignment.Right,
  100
);

statusBar.text = `😊 ${currentStress}%`;  // Emoji changes by stress level
statusBar.tooltip = 'Click to see stress details';
statusBar.command = 'vibecheck.openManagement';
statusBar.show();
```

### Emoji States

```
0-20%   😊  (Happy)
21-40%  😐  (Neutral)
41-60%  😕  (Concerned)
61-80%  😠  (Frustrated)
81-100% 🤯  (Overwhelmed)
```

---

## 🔍 Diagnostics Monitoring

### Listening for Errors

```typescript
// VS Code diagnostics API
const diagnosticsCollection = vscode.languages.createDiagnosticCollection();

// Listen to changes
vscode.languages.onDidChangeDiagnostics(event => {
  for (const uri of event.uris) {
    const diags = vscode.languages.getDiagnostics(uri);
    const errorCount = diags.filter(d => 
      d.severity === vscode.DiagnosticSeverity.Error
    ).length;
    
    syntaxErrorMonitor.updateErrorCount(errorCount);
  }
});
```

### Filtering Diagnostics

```typescript
// By severity
const errors = diagnostics.filter(d => 
  d.severity === vscode.DiagnosticSeverity.Error
);

// By source
const tsErrors = diagnostics.filter(d => 
  d.source === 'ts'
);

// By range
const errorsInRange = diagnostics.filter(d =>
  d.range.start.line >= startLine && d.range.end.line <= endLine
);
```

---

## 🎨 Styling & Themes

### Glassmorphism CSS

```css
.glass-panel {
  background: rgba(26, 0, 51, 0.8);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(168, 43, 226, 0.2);
  border-radius: 12px;
}

.glow-effect {
  box-shadow: 0 0 20px rgba(168, 43, 226, 0.3);
}
```

### Tailwind Classes

```
/* Colors */
bg-cyber-dark      // #1a0033
text-cyber-green   // #22b14c
border-cyber-magenta  // #a82be2

/* Effects */
backdrop-blur-glass    // 16px blur
animate-pulse-glow     // Pulsing animation
shadow-glow-green      // Green glow shadow
```

---

## 🐛 Debugging API

### Extension Debugger

```bash
# Launch debugger
F5 in VS Code

# In debugger console:
> vscode.window.showErrorMessage('Debug test')
> frustrationTracker.getStress()
> syntaxErrorMonitor.getMetrics()
```

### Console Logging

```typescript
// Enable debug output
const DEBUG = process.env.DEBUG === 'vibecheck';

if (DEBUG) {
  console.log('Stress updated:', newStress);
}
```

---

## 🔗 Cross-Module Communication

### Module Dependencies

```
extension.ts (main orchestrator)
├── frustrationTracker (stress engine)
├── syntaxErrorMonitor (error detection)
├── facialExpressionDetector (expression API)
├── lofiController (player UI)
├── managementPanel (settings UI)
├── settingsManager (config handler)
├── aiMentor (advice engine)
└── vibeBreak (overlay UI)
```

### Data Flow

```
User Input
    ↓
[syntaxErrorMonitor, frustrationTracker, facialExpressionDetector]
    ↓
frustrationTracker.updateManual() / .updateSyntax() / .updateFacial()
    ↓
onStressChange event fires
    ↓
[statusBar.update(), vibeBreak.maybeShow(), managementPanel.refresh()]
    ↓
User sees updates
```

---

## 📋 Type Definitions

### Core Types

```typescript
type StressLevel = number;  // 0-100

type Emotion = 
  | 'neutral'
  | 'happy'
  | 'sad'
  | 'angry'
  | 'confused';

type DiagnosticSeverity =
  | 'error'
  | 'warning'
  | 'information'
  | 'hint';
```

---

## 🚀 Extension Lifecycle

### Activation Events

```json
{
  "activationEvents": [
    "onStartupFinished"
  ]
}
```

Triggers when:
- VS Code starts
- User opens a workspace

### Deactivation

```typescript
export function deactivate() {
  // Cleanup
  statusBar.dispose();
  syntaxErrorMonitor.dispose();
  facialExpressionDetector.dispose();
  
  console.log('Vibe Check deactivated');
}
```

---

## 📞 Getting Help

### Logs

```bash
# View extension logs
View → Output → Choose "Vibe Check" from dropdown
```

### Troubleshooting

```typescript
// Get diagnostic info
console.log({
  stress: frustrationTracker.getStress(),
  errors: syntaxErrorMonitor.getMetrics(),
  settings: vscode.workspace.getConfiguration('vibecheck')
});
```

---

**API Version:** 1.0  
**Extension API Compatibility:** VS Code 1.108.1+  
**Last Updated:** 2024
