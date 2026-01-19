import * as vscode from 'vscode';
import * as path from 'path';

export class VibeBreakManager {
  private vibePanel: vscode.WebviewPanel | undefined;
  private memeIndex = 0;
  private memes = [
    {
      emoji: '😤',
      text: 'Even bugs have bugs!',
    },
    {
      emoji: '🎉',
      text: 'You\'re doing great, keep coding!',
    },
    {
      emoji: '🧘',
      text: 'Breathe... the code will still be there.',
    },
    {
      emoji: '🚀',
      text: 'Your bug is just a feature waiting to happen!',
    },
    {
      emoji: '💜',
      text: 'Take a break, you deserve it!',
    },
    {
      emoji: '🎵',
      text: 'Lo-fi beats and chill vibes incoming...',
    },
    {
      emoji: '🌿',
      text: 'Green screen = green vibes',
    },
    {
      emoji: '⭐',
      text: 'You\'re a star developer, stressed star!',
    },
  ];

  constructor(private extensionUri: vscode.Uri) {}

  public showVibeBreak() {
    if (this.vibePanel) {
      this.vibePanel.reveal(vscode.ViewColumn.One);
    } else {
      this.vibePanel = vscode.window.createWebviewPanel(
        'vibeBreak',
        'Vibe Break 🧘',
        vscode.ViewColumn.One,
        {
          enableScripts: true,
          localResourceRoots: [this.extensionUri],
          enableCommandUris: true,
        }
      );

      this.vibePanel.webview.html = this.getVibeBreakHTML();

      // Handle messages from WebView
      this.vibePanel.webview.onDidReceiveMessage((message) => {
        if (message.command === 'openLoFi') {
          vscode.env.openExternal(vscode.Uri.parse(message.url));
        }
      });

      this.vibePanel.onDidDispose(() => {
        this.vibePanel = undefined;
      });

      // Start rotating memes and audio
      this.startVibeSession();
    }
  }

  private startVibeSession() {
    // Rotate memes every 3 seconds
    let rotation = 0;
    const memeRotation = setInterval(() => {
      rotation++;
      if (rotation > 10) {
        clearInterval(memeRotation);
        if (this.vibePanel) {
          this.vibePanel.dispose();
        }
      } else {
        this.rotateToNextMeme();
      }
    }, 3000);
  }

  private rotateToNextMeme() {
    this.memeIndex = (this.memeIndex + 1) % this.memes.length;
    if (this.vibePanel) {
      this.vibePanel.webview.postMessage({
        command: 'updateMeme',
        meme: this.memes[this.memeIndex],
      });
    }
  }

  private getVibeBreakHTML(): string {
    // Using a direct lo-fi stream that works in WebView (no external iframe needed)
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vibe Break</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #1a0033 0%, #2d004d 50%, #1a0033 100%);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
    }

    body::before {
      content: '';
      position: absolute;
      width: 300px;
      height: 300px;
      background: rgba(138, 43, 226, 0.1);
      border-radius: 50%;
      top: 10%;
      left: 10%;
      filter: blur(80px);
      animation: float 8s ease-in-out infinite;
    }

    body::after {
      content: '';
      position: absolute;
      width: 400px;
      height: 400px;
      background: rgba(34, 177, 76, 0.05);
      border-radius: 50%;
      bottom: 10%;
      right: 10%;
      filter: blur(100px);
      animation: float 12s ease-in-out infinite reverse;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(30px); }
    }

    .container {
      position: relative;
      z-index: 10;
      text-align: center;
      max-width: 800px;
      padding: 40px;
    }

    .title {
      color: #22b14c;
      font-size: 3.5em;
      margin-bottom: 30px;
      text-shadow: 0 0 20px rgba(34, 177, 76, 0.5);
      font-weight: 700;
    }

    .meme-container {
      background: rgba(45, 0, 77, 0.6);
      backdrop-filter: blur(10px);
      border: 2px solid rgba(138, 43, 226, 0.3);
      border-radius: 30px;
      padding: 50px;
      margin: 30px 0;
      animation: slideIn 0.5s ease-out;
      box-shadow: 0 8px 32px rgba(138, 43, 226, 0.2);
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .emoji {
      font-size: 5em;
      margin-bottom: 20px;
      display: inline-block;
      animation: bounce 2s ease-in-out infinite;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    .meme-text {
      font-size: 1.8em;
      color: #22b14c;
      font-weight: 600;
      margin-bottom: 20px;
      text-shadow: 0 2px 10px rgba(34, 177, 76, 0.3);
    }

    .audio-section {
      margin-top: 40px;
      background: rgba(34, 177, 76, 0.1);
      border: 2px solid rgba(34, 177, 76, 0.3);
      border-radius: 20px;
      padding: 20px;
      backdrop-filter: blur(10px);
    }

    .audio-title {
      color: #22b14c;
      font-size: 1.2em;
      margin-bottom: 15px;
      font-weight: 600;
    }

    .audio-player {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;
    }

    .play-button {
      padding: 15px 40px;
      font-size: 1.1em;
      background: rgba(34, 177, 76, 0.4);
      border: 2px solid #22b14c;
      color: #22b14c;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .play-button:hover {
      background: rgba(34, 177, 76, 0.6);
      box-shadow: 0 0 20px rgba(34, 177, 76, 0.4);
      transform: scale(1.05);
    }

    .play-button:active {
      transform: scale(0.95);
    }

    .audio-info {
      color: rgba(34, 177, 76, 0.7);
      font-size: 0.95em;
      text-align: center;
    }

    iframe {
      width: 100%;
      height: 200px;
      border: none;
      border-radius: 15px;
      background: rgba(0, 0, 0, 0.3);
    }

    .timer {
      color: #a82be2;
      font-size: 1.5em;
      margin-top: 30px;
      font-weight: 600;
      text-shadow: 0 0 10px rgba(168, 43, 226, 0.5);
    }

    .close-hint {
      color: rgba(34, 177, 76, 0.6);
      font-size: 0.9em;
      margin-top: 40px;
      font-style: italic;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="title">✨ VIBE CHECK ✨</div>
    
    <div class="meme-container">
      <div class="emoji" id="emoji">😤</div>
      <div class="meme-text" id="memeText">Even bugs have bugs!</div>
    </div>

    <div class="audio-section">
      <div class="audio-title">🎵 Lo-Fi Beats to Code By</div>
      <div class="audio-player">
        <button id="playBtn" class="play-button">▶️ Play Lo-Fi Beats</button>
        <p class="audio-info">Click play to start the lo-fi beats stream</p>
      </div>
    </div>

    <div class="timer">⏱️ Take 30 seconds to breathe...</div>
    <div class="close-hint">This overlay will auto-close in a moment</div>
  </div>

  <script>
    const vscode = acquireVsCodeApi();
    let audioPlayer = null;

    // Initialize play button
    document.addEventListener('DOMContentLoaded', () => {
      const playBtn = document.getElementById('playBtn');
      if (playBtn) {
        playBtn.addEventListener('click', () => {
          openLoFiStream();
        });
      }
    });

    function openLoFiStream() {
      // Open lo-fi beats in default browser
      const loFiUrl = 'https://www.youtube.com/watch?v=jfKfPfyJRdk';
      vscode.postMessage({
        command: 'openLoFi',
        url: loFiUrl
      });
    }

    window.addEventListener('message', (event) => {
      const message = event.data;
      if (message.command === 'updateMeme') {
        document.getElementById('emoji').textContent = message.meme.emoji;
        document.getElementById('memeText').textContent = message.meme.text;
      }
    });

    // Allow ESC to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        vscode.postMessage({ command: 'closeVibeBreak' });
      }
    });
  </script>
</body>
</html>`;
  }

  public dispose() {
    if (this.vibePanel) {
      this.vibePanel.dispose();
      this.vibePanel = undefined;
    }
  }
}
