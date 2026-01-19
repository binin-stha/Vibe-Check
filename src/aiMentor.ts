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
      const mode = message.mode;
      
      this.chatHistory.push({
        role: 'user',
        content: userMessage,
        timestamp: new Date(),
      });

      // Inform webview to show progress bar
      webview.postMessage({ command: 'startProgress', mode });

      // Get AI response based on mode
      const response = mode === 'roast'
        ? await this.getRoastResponse(userMessage)
        : await this.getAIResponse(userMessage);

      // Stop progress animation
      webview.postMessage({ command: 'stopProgress', mode });
      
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
        mode,
      });
    }

    if (message.command === 'analyzeCode') {
      const editor = vscode.window.activeTextEditor;
      const mode = message.mode;
      
      if (editor) {
        const code = editor.document.getText();
        webview.postMessage({ command: 'startProgress', mode });
        
        const onChunk = (chunk: string) => webview.postMessage({ command: 'progressChunk', chunk, mode });
        const response = mode === 'roast'
          ? await this.roastingEngine.roastCode(code, this.currentPersona, onChunk)
          : await this.analyzeCodeWithAI(code, onChunk);
        
        webview.postMessage({ command: 'stopProgress', mode });
        
        const content = typeof response === 'string' ? response : `${response.roast}\n\n${response.vibeFix || ''}`;
        
        webview.postMessage({
          command: 'addMessage',
          message: {
            role: 'assistant',
            content: content,
          },
          mode,
        });

        this.chatHistory.push({
          role: 'assistant',
          content: content,
          timestamp: new Date(),
        });
      }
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
    // Use OpenRouter (same model used for roasting) for consistent, relevant responses.
    const systemPrompt = `You are an expert, supportive, and friendly coding mentor who provides clear, actionable advice. Your responses should:
- Be specific and relevant to the user's exact question
- Include practical code examples when helpful
- Explain the "why" behind best practices
- Use a casual, encouraging tone with occasional humor
- Keep explanations concise but thorough (2-4 sentences for simple questions, 5-6 for complex ones)
- Suggest debugging steps or resources when the user is stuck
- Reference specific language features or patterns when relevant
Focus on being genuinely helpful, not just supportive. If you don't have enough context, ask clarifying questions.`;

    const aiText = await this.roastingEngine.generateText(systemPrompt, userMessage, 512, onChunk);
    if (aiText.startsWith('🦆 Missing OpenRouter API key') || aiText.startsWith('🦆 Oops! OpenRouter error')) {
      // Fallback to demo messages if OpenRouter isn't configured
      return this.getDemoResponse(userMessage);
    }

    return aiText;
  }

  private async analyzeCodeWithAI(code: string, onChunk?: (chunk: string) => void): Promise<string> {
    const systemPrompt = `You are a thoughtful, encouraging code reviewer. When analyzing code:
- Point out what the code does well first
- Identify specific issues or improvements (performance, readability, best practices)
- Suggest concrete fixes with brief code examples where helpful
- Explain why the suggestion matters
- Be kind and constructive, not critical
- Focus on 2-3 key improvements, not overwhelming the user
Avoid being condescending. Frame suggestions as learning opportunities.`;
    const prompt = `Review this code and provide constructive, specific feedback:\n\n${code.substring(0, 1000)}`;
    
    const response = await this.roastingEngine.generateText(systemPrompt, prompt, 512, onChunk);
    return response;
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

    // Separate chat histories for each mode
    let adviceMessages = [];
    let roastMessages = [];

    function refreshChatDisplay() {
      chatContainer.innerHTML = '';
      const messages = currentMode === 'advice' ? adviceMessages : roastMessages;
      messages.forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.className = \`message \${msg.role}\`;
        const codeBlockRegex = /\`\`\`(\\w+)?\\n([\\s\\S]*?)\`\`\`/g;
        msgDiv.innerHTML = msg.content.replace(codeBlockRegex, '<pre>$2</pre>');
        chatContainer.appendChild(msgDiv);
      });
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function startProgress(mode) {
      const wrapper = document.getElementById('progressWrapper');
      const bar = document.getElementById('progressBar');
      if (!wrapper || !bar) return;
      wrapper.style.display = 'block';
      progressWidth = 4;
      bar.style.width = progressWidth + '%';
      if (progressInterval) clearInterval(progressInterval);
      progressInterval = setInterval(() => {
        const delta = progressWidth < 60 ? (Math.random() * 6) + 2 : (Math.random() * 2) + 0.2;
        progressWidth = Math.min(98, progressWidth + delta);
        bar.style.width = progressWidth + '%';
      }, 300);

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

      if (typingDiv) {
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
        } else {
          personaSelector.classList.remove('visible');
        }

        refreshChatDisplay();
        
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
          mode: currentMode,
        });
        messageInput.value = '';
      }
    });

    analyzeBtn.addEventListener('click', () => {
      vscode.postMessage({
        command: 'analyzeCode',
        mode: currentMode,
      });
    });

    messageInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendBtn.click();
      }
    });

    function addMessage(text, role) {
      const msgObj = { role, content: text };
      
      if (currentMode === 'advice') {
        adviceMessages.push(msgObj);
      } else {
        roastMessages.push(msgObj);
      }

      const msgDiv = document.createElement('div');
      msgDiv.className = \`message \${role}\`;
      const codeBlockRegex = /\`\`\`(\\w+)?\\n([\\s\\S]*?)\`\`\`/g;
      msgDiv.innerHTML = text.replace(codeBlockRegex, '<pre>$2</pre>');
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
        if (typingDiv) {
          const escaped = message.chunk.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          typingBuffer += escaped;
          typingDiv.innerText = typingBuffer;
          chatContainer.scrollTop = chatContainer.scrollHeight;
        }
      }
    });

    // Initial greeting
    adviceMessages.push({ role: 'assistant', content: '💬 Welcome to Advice mode! Ask for coding help.' });
    roastMessages.push({ role: 'assistant', content: '🦆 Welcome to Roast mode! Pick a persona and paste code.' });
    refreshChatDisplay();
  </script>
</body>
</html>`;
  }
}
