import * as vscode from 'vscode';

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

  constructor(private extensionUri: vscode.Uri) {
    this.loadApiKey();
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

      // Get AI response
      const response = await this.getAIResponse(userMessage);
      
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
        const response = await this.analyzeCodeWithAI(code);
        
        webview.postMessage({
          command: 'addMessage',
          message: {
            role: 'assistant',
            content: response,
          },
        });

        this.chatHistory.push({
          role: 'assistant',
          content: response,
          timestamp: new Date(),
        });
      }
    }
  }

  private async getAIResponse(userMessage: string): Promise<string> {
    try {
      // If no API key, provide a friendly demo response
      if (!this.apiKey) {
        return this.getDemoResponse(userMessage);
      }

      // Call Gemini API
      const response = await this.callGeminiAPI(userMessage);
      return response;
    } catch (error) {
      console.error('Error getting AI response:', error);
      return "Oops! My vibe sensors are acting up. Try again in a moment! 🧘‍♀️";
    }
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
    }

    button:hover {
      background: rgba(34, 177, 76, 0.5);
      box-shadow: 0 0 12px rgba(34, 177, 76, 0.3);
    }

    button:active {
      transform: scale(0.95);
    }

    .header {
      padding: 12px;
      border-bottom: 1px solid rgba(168, 43, 226, 0.2);
      font-weight: 600;
      color: #22b14c;
      text-align: center;
      font-size: 0.95em;
    }
  </style>
</head>
<body>
  <div class="header">💬 Vibe Mentor</div>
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
      msgDiv.textContent = text;
      chatContainer.appendChild(msgDiv);
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    window.addEventListener('message', (event) => {
      const message = event.data;
      if (message.command === 'addMessage') {
        addMessage(message.message.content, message.message.role);
      }
    });

    // Initial greeting
    addMessage('Hey there! Ready to code with some vibes? 🧘‍♀️ Feel free to chat or hit "Analyze" to get feedback on your code!', 'assistant');
  </script>
</body>
</html>`;
  }
}
