import * as vscode from 'vscode';
import { RoastingEngine, RoastPersona } from './roastingEngine';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export class AIMentorProvider implements vscode.WebviewViewProvider {
  public static readonly viewType = 'vibe-check.aiMentor';
  private view?: vscode.WebviewView;
  private chatHistory: ChatMessage[] = [];
  private apiKey: string = '';
  private roastingEngine: RoastingEngine;
  private currentMode: 'advice' | 'roast' = 'advice';
  private currentPersona: RoastPersona = 'genz';

  constructor(private extensionUri: vscode.Uri) {
    this.loadApiKey();
    this.roastingEngine = new RoastingEngine();
  }

  private loadApiKey() {
    // Try to get API key from environment or VS Code settings
    const config = vscode.workspace.getConfiguration('vibe-check');
    this.apiKey = config.get<string>('geminiApiKey') || '';
  }

  public resolveWebviewView(
    webviewView: vscode.WebviewView,
    _context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken
  ) {
    this.view = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this.extensionUri],
    };

    webviewView.webview.html = this.getWebviewContent();

    webviewView.webview.onDidReceiveMessage((message) => {
      this.handleMessage(message, webviewView.webview);
    });
  }

  private async handleMessage(
    message: any,
    webview: vscode.Webview
  ) {
    if (message.command === 'sendMessage') {
      const userMessage = message.text;
      this.chatHistory.push({
        role: 'user',
        content: userMessage,
        timestamp: new Date(),
      });

      // Inform webview to show progress bar
      webview.postMessage({ command: 'startProgress', mode: this.currentMode });


      // getAIResponse/getRoastResponse will accept an optional onChunk callback
      const onChunk = (chunk: string) => webview.postMessage({ command: 'progressChunk', chunk });

      // Get AI response based on current mode
      const response = this.currentMode === 'roast'
        ? await this.getRoastResponse(userMessage, onChunk)
        : await this.getAIResponse(userMessage, onChunk);

      // Stop progress animation
      webview.postMessage({ command: 'stopProgress' });
      
      this.chatHistory.push({
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      });

      webview.postMessage({
        command: 'addMessage',
        message: {
          role: 'assistant',
          content: response,
        },
      });
    }

    if (message.command === 'analyzeCode') {
      const editor = vscode.window.activeTextEditor;
      if (editor) {
        const code = editor.document.getText();
        webview.postMessage({ command: 'startProgress', mode: this.currentMode });
        const onChunk = (chunk: string) => webview.postMessage({ command: 'progressChunk', chunk });
        const response = this.currentMode === 'roast'
          ? await this.roastingEngine.roastCode(code, this.currentPersona, onChunk)
          : await this.analyzeCodeWithAI(code);
        webview.postMessage({ command: 'stopProgress' });
        
        const content = typeof response === 'string' ? response : `${response.roast}\n\n${response.vibeFix || ''}`;
        
        webview.postMessage({
          command: 'addMessage',
          message: {
            role: 'assistant',
            content: content,
          },
        });

        this.chatHistory.push({
          role: 'assistant',
          content: content,
          timestamp: new Date(),
        });
      }
    }

    if (message.command === 'setMode') {
      this.currentMode = message.mode;
      webview.postMessage({
        command: 'modeChanged',
        mode: this.currentMode,
      });
    }

    if (message.command === 'setPersona') {
      this.currentPersona = message.persona;
    }
  }

  private async getRoastResponse(code: string, onChunk?: (chunk: string) => void): Promise<string> {
    const result = await this.roastingEngine.roastCode(code, this.currentPersona, onChunk);
    if (result.vibeFix) {
      return `${result.roast}\n\n**Vibe-Fix:**\n\`\`\`\n${result.vibeFix}\n\`\`\``;
    }
    return result.roast;
  }

  private async getAIResponse(userMessage: string, onChunk?: (chunk: string) => void): Promise<string> {
    // Prefer OpenRouter (same model used for roasting) for consistent, relevant responses.
    const systemPrompt = `You are a supportive, funny, and zen-like coding mentor. Use a casual, encouraging tone with humor. When explaining errors, make jokes and keep things light. Keep responses concise and relevant.`;

    const aiText = await this.roastingEngine.generateText(systemPrompt, userMessage, 300, onChunk);
    if (aiText.startsWith('🦆 Missing OpenRouter API key') || aiText.startsWith('🦆 Oops! OpenRouter error')) {
      // Fallback to demo messages if OpenRouter isn't configured
      return this.getDemoResponse(userMessage);
    }

    return aiText;
  }

  private async callGeminiAPI(prompt: string): Promise<string> {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are a supportive, funny, and zen-like coding mentor. Use a casual, encouraging tone with humor. When explaining errors, make jokes and keep things light. Keep responses concise (1-2 sentences). User message: ${prompt}`,
                  },
                ],
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json() as any;
      const text =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        'Your vibe is appreciated, but my neurons need a moment! 🧠';

      return text;
    } catch (error) {
      console.error('Gemini API error:', error);
      return this.getDemoResponse(prompt);
    }
  }

  private async analyzeCodeWithAI(code: string): Promise<string> {
    if (!this.apiKey) {
      return this.getDemoCodeAnalysis();
    }

    try {
      const response = await this.callGeminiAPI(
        `Analyze this code for issues in a funny, supportive way. If there are errors, explain them with humor and a no-pressure attitude: \n\n${code.substring(0, 500)}`
      );
      return response;
    } catch (error) {
      return this.getDemoCodeAnalysis();
    }
  }

  private getDemoResponse(message: string): string {
    const responses = [
      "Your stress levels are going UP, but your code vibes are DOWN! Keep breathing! 🌿",
      "Errors are just your code's way of saying hi! No worries, you got this! 💜",
      "That semicolon forgot to show up? Classic bug move. You'll fix it in seconds! ⚡",
      "Your fingers are doing a little dance, and I'm here for the rhythm! Keep it up! 🎵",
      "The code chaos is temporary, but your talent is permanent! 🚀",
      "Did your function just ghost you? Don't worry, it happens to the best of us! 👻",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private getDemoCodeAnalysis(): string {
    const analyses = [
      "This function is just having a mid-life crisis, no biggie! It'll pass. 😄",
      "I see some syntax confusion here, but honestly? We've all been there. You're on fire! 🔥",
      "Your code structure is like a beautiful puzzle—still assembling it! 🧩",
      "Errors found! But hey, finding bugs is actually a superpower. Keep crushing it! 💪",
    ];
    return analyses[Math.floor(Math.random() * analyses.length)];
  }

  public updateWithFrustrationData(stressLevel: number) {
    if (this.view) {
      let supportMessage = '';
      if (stressLevel > 80) {
        supportMessage =
          'Whoa there! Your stress meter is climbing! Take a vibe break? You deserve it! 🧘';
      } else if (stressLevel > 50) {
        supportMessage =
          'I sense some tension! Remember: bugs are features in disguise. You got this! 💚';
      } else if (stressLevel > 0) {
        supportMessage = 'Smooth coding vibes! Keep that flow state going! ✨';
      }

      if (supportMessage) {
        this.view.webview.postMessage({
          command: 'addMessage',
          message: {
            role: 'assistant',
            content: supportMessage,
            isAuto: true,
          },
        });
      }
    }
  }

  private getWebviewContent(): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vibe Mentor</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
        'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
        sans-serif;
      background: linear-gradient(135deg, #1a0033 0%, #2d004d 50%);
      color: #e0e0e0;
      height: 100vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .header {
      padding: 12px;
      border-bottom: 1px solid rgba(168, 43, 226, 0.2);
      font-weight: 600;
      color: #22b14c;
      text-align: center;
      font-size: 0.95em;
    }

    .mode-selector {
      display: flex;
      gap: 8px;
      padding: 10px 12px;
      background: rgba(0, 0, 0, 0.2);
      border-bottom: 1px solid rgba(168, 43, 226, 0.2);
    }

    .mode-btn {
      flex: 1;
      padding: 8px 12px;
      border: 1px solid rgba(168, 43, 226, 0.4);
      background: rgba(45, 0, 77, 0.4);
      color: rgba(224, 224, 224, 0.6);
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.85em;
      font-weight: 500;
      transition: all 0.2s;
    }

    .mode-btn.active {
      background: rgba(34, 177, 76, 0.3);
      border-color: #22b14c;
      color: #22b14c;
      box-shadow: 0 0 8px rgba(34, 177, 76, 0.2);
    }

    .mode-btn:hover:not(.active) {
      background: rgba(45, 0, 77, 0.6);
      border-color: rgba(168, 43, 226, 0.6);
    }

    .persona-selector {
      display: none;
      padding: 10px 12px;
      background: rgba(0, 0, 0, 0.2);
      border-bottom: 1px solid rgba(168, 43, 226, 0.2);
    }

    .persona-selector.visible {
      display: block;
    }

    .persona-selector label {
      font-size: 0.8em;
      color: rgba(224, 224, 224, 0.7);
      display: block;
      margin-bottom: 6px;
    }

    select {
      width: 100%;
      padding: 6px 8px;
      border: 1px solid rgba(168, 43, 226, 0.4);
      background: rgba(45, 0, 77, 0.6);
      color: #e0e0e0;
      border-radius: 6px;
      font-size: 0.85em;
    }

    select:focus {
      outline: none;
      border-color: #22b14c;
      box-shadow: 0 0 6px rgba(34, 177, 76, 0.2);
    }

    .chat-container {
      flex: 1;
      overflow-y: auto;
      padding: 15px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .message {
      padding: 12px 16px;
      border-radius: 12px;
      animation: slideIn 0.3s ease-out;
      word-wrap: break-word;
      max-width: 95%;
      white-space: pre-wrap;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 0.9em;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .message.user {
      align-self: flex-end;
      background: rgba(168, 43, 226, 0.3);
      border-left: 3px solid #a82be2;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto;
    }

    .message.assistant {
      align-self: flex-start;
      background: rgba(34, 177, 76, 0.2);
      border-left: 3px solid #22b14c;
    }

    .input-area {
      padding: 12px;
      border-top: 1px solid rgba(168, 43, 226, 0.2);
      display: flex;
      gap: 8px;
      background: rgba(0, 0, 0, 0.3);
    }

    input {
      flex: 1;
      padding: 10px 12px;
      border: 1px solid rgba(168, 43, 226, 0.3);
      border-radius: 8px;
      background: rgba(45, 0, 77, 0.6);
      color: #e0e0e0;
      font-size: 0.9em;
    }

    input::placeholder {
      color: rgba(224, 224, 224, 0.5);
    }

    input:focus {
      outline: none;
      border-color: #22b14c;
      box-shadow: 0 0 8px rgba(34, 177, 76, 0.3);
    }

    button {
      padding: 10px 16px;
      background: rgba(34, 177, 76, 0.3);
      border: 1px solid #22b14c;
      color: #22b14c;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.85em;
      transition: all 0.2s;
      white-space: nowrap;
    }

    button:hover {
      background: rgba(34, 177, 76, 0.5);
      box-shadow: 0 0 12px rgba(34, 177, 76, 0.3);
    }

    button:active {
      transform: scale(0.95);
    }

    /* Progress bar for API responses */
    .progress-wrapper {
      height: 6px;
      width: 100%;
      background: rgba(255,255,255,0.04);
      border-radius: 4px;
      margin: 10px 12px 0 12px;
      overflow: hidden;
      display: none;
    }

    .progress-bar {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, #a82be2, #22b14c);
      transition: width 200ms linear;
    }
  </style>
</head>
<body>
  <div class="header">💬 Vibe Mentor</div>
  
  <div class="mode-selector">
    <button class="mode-btn active" data-mode="advice">💬 Advice</button>
    <button class="mode-btn" data-mode="roast">🦆 Roast</button>
  </div>

  <div class="persona-selector" id="personaSelector">
    <label for="personaSelect">Duck Persona:</label>
    <select id="personaSelect">
      <option value="genz">Gen-Z Duck 🤪 (Chill vibes)</option>
      <option value="aggressive">Aggressive Motivator 💪 (No mercy)</option>
      <option value="brainrot">Brain Rot Specialist 🧠‍💫 (Chaotic)</option>
    </select>
  </div>

  <div class="progress-wrapper" id="progressWrapper"><div class="progress-bar" id="progressBar"></div></div>
  <div class="chat-container" id="chatContainer"></div>
  <div class="input-area">
    <input type="text" id="messageInput" placeholder="Share your coding vibes..." />
    <button id="sendBtn">Send</button>
    <button id="analyzeBtn">📊 Analyze</button>
  </div>

  <script>
    const vscode = acquireVsCodeApi();
    const chatContainer = document.getElementById('chatContainer');
    const messageInput = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const modeBtns = document.querySelectorAll('.mode-btn');
    const personaSelector = document.getElementById('personaSelector');
    const personaSelect = document.getElementById('personaSelect');

    let currentMode = 'advice';
    let currentPersona = 'genz';
    let progressInterval = null;
    let progressWidth = 0;
    let typingDiv = null;
    let typingBuffer = '';

    function startProgress(mode) {
      const wrapper = document.getElementById('progressWrapper');
      const bar = document.getElementById('progressBar');
      if (!wrapper || !bar) return;
      wrapper.style.display = 'block';
      progressWidth = 4;
      bar.style.width = progressWidth + '%';
      if (progressInterval) clearInterval(progressInterval);
      progressInterval = setInterval(() => {
        // increase quickly at first, then slow down
        const delta = progressWidth < 60 ? (Math.random() * 6) + 2 : (Math.random() * 2) + 0.2;
        progressWidth = Math.min(98, progressWidth + delta);
        bar.style.width = progressWidth + '%';
      }, 300);

      // create a typing placeholder message
      typingBuffer = '';
      typingDiv = document.createElement('div');
      typingDiv.className = 'message assistant typing';
      typingDiv.innerText = '';
      chatContainer.appendChild(typingDiv);
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function stopProgress() {
      const wrapper = document.getElementById('progressWrapper');
      const bar = document.getElementById('progressBar');
      if (!wrapper || !bar) return;
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      bar.style.width = '100%';
      setTimeout(() => {
        wrapper.style.display = 'none';
        bar.style.width = '0%';
      }, 500);

      // finalize typing placeholder
      if (typingDiv) {
        // convert buffer (plain text) to HTML with simple code-block handling
        const codeBlockRegex = /\`\`\`(\\w+)?\\n([\\s\\S]*?)\`\`\`/g;
        typingDiv.innerHTML = typingBuffer.replace(codeBlockRegex, '<pre>$2</pre>');
        typingDiv = null;
        typingBuffer = '';
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    }

    // Mode switching
    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMode = btn.dataset.mode;
        
        if (currentMode === 'roast') {
          personaSelector.classList.add('visible');
          addMessage('🦆 Duck mode activated! Choose your roasting persona and paste some code to get started!', 'assistant');
        } else {
          personaSelector.classList.remove('visible');
          addMessage('💬 Back to advice mode! What coding challenges are you facing?', 'assistant');
        }
        
        vscode.postMessage({
          command: 'setMode',
          mode: currentMode,
        });
      });
    });

    // Persona selection
    personaSelect.addEventListener('change', () => {
      currentPersona = personaSelect.value;
      vscode.postMessage({
        command: 'setPersona',
        persona: currentPersona,
      });
    });

    sendBtn.addEventListener('click', () => {
      const text = messageInput.value.trim();
      if (text) {
        addMessage(text, 'user');
        vscode.postMessage({
          command: 'sendMessage',
          text: text,
        });
        messageInput.value = '';
      }
    });

    analyzeBtn.addEventListener('click', () => {
      vscode.postMessage({
        command: 'analyzeCode',
      });
    });

    messageInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendBtn.click();
      }
    });

    function addMessage(text, role) {
      const msgDiv = document.createElement('div');
      msgDiv.className = \`message \${role}\`;
      msgDiv.innerHTML = text.replace(/\`\`\`(\\w+)?\\n([\\s\\S]*?)\`\`\`/g, '<pre>\\$2</pre>');
      chatContainer.appendChild(msgDiv);
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    window.addEventListener('message', (event) => {
      const message = event.data;
      if (message.command === 'addMessage') {
        addMessage(message.message.content, message.message.role);
      } else if (message.command === 'startProgress') {
        startProgress(message.mode);
      } else if (message.command === 'stopProgress') {
        stopProgress();
      } else if (message.command === 'progressChunk') {
        // append incoming chunk to typing buffer and update placeholder
        if (typingDiv) {
          // append raw text safely (escape < & >)
          const escaped = message.chunk.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          typingBuffer += escaped;
          // update visible typing preview (simple, may include partial JSON)
          typingDiv.innerText = typingBuffer;
          chatContainer.scrollTop = chatContainer.scrollHeight;
        }
      }
    });

    // Initial greeting
    addMessage('Hey there! 💜 Ready to code with some vibes? Choose between Advice mode for mentoring or Roast mode for roasting your code!', 'assistant');
  </script>
</body>
</html>`;
  }
}
