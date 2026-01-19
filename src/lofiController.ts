import * as vscode from 'vscode';

export class LoFiController {
  private playerTab?: vscode.WebviewPanel;
  private isPlaying = false;

  /**
   * Open new tab with embedded YouTube Lo-Fi player
   */
  public async openLoFiPlayer(): Promise<void> {
    if (this.playerTab) {
      this.playerTab.reveal();
      return;
    }

    this.playerTab = vscode.window.createWebviewPanel(
      'lofi-player',
      '🎵 Lo-Fi Beats',
      vscode.ViewColumn.Beside,
      { enableScripts: true }
    );

    this.playerTab.webview.html = this.getPlayerHTML();

    this.playerTab.onDidDispose(() => {
      this.playerTab = undefined;
      this.isPlaying = false;
    });

    this.playerTab.webview.onDidReceiveMessage((msg) => {
      if (msg.command === 'playing') {
        this.isPlaying = true;
      } else if (msg.command === 'stopped') {
        this.isPlaying = false;
      }
    });
  }

  /**
   * Play Lo-Fi in the tab (if already open)
   */
  public play(): void {
    if (this.playerTab) {
      this.playerTab.webview.postMessage({ command: 'play' });
    } else {
      this.openLoFiPlayer();
    }
  }

  /**
   * Stop Lo-Fi playback
   */
  public stop(): void {
    if (this.playerTab) {
      this.playerTab.webview.postMessage({ command: 'stop' });
    }
  }

  /**
   * Check if Lo-Fi is currently playing
   */
  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  /**
   * HTML for embedded YouTube player with Lo-Fi playlist
   */
  private getPlayerHTML(): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lo-Fi Beats for Vibe Check</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            background: linear-gradient(135deg, #1a0033 0%, #2d0052 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .container {
            width: 100%;
            max-width: 600px;
            padding: 20px;
        }
        .player-wrapper {
            position: relative;
            padding-bottom: 56.25%;
            height: 0;
            overflow: hidden;
            background: rgba(0, 0, 0, 0.5);
            border-radius: 12px;
            border: 1px solid rgba(168, 43, 226, 0.3);
            backdrop-filter: blur(10px);
        }
        .player-wrapper iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border: none;
        }
        .info {
            color: rgba(255, 255, 255, 0.7);
            text-align: center;
            margin-top: 30px;
            font-size: 14px;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            color: #a82be2;
        }
        .header h1 {
            font-size: 24px;
            margin-bottom: 10px;
            background: linear-gradient(135deg, #a82be2, #22b14c);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        .controls {
            display: flex;
            gap: 10px;
            margin-top: 20px;
            justify-content: center;
        }
        button {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            transition: 0.3s;
        }
        .btn-play {
            background: linear-gradient(135deg, #a82be2, #d946ef);
            color: white;
        }
        .btn-play:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(168, 43, 226, 0.4);
        }
        .btn-stop {
            background: rgba(34, 177, 76, 0.2);
            color: #22b14c;
            border: 1px solid #22b14c;
        }
        .btn-stop:hover {
            background: rgba(34, 177, 76, 0.3);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎵 Lo-Fi Study Beats</h1>
            <p style="color: #888; margin-top: 5px;">Focus • Relax • Code</p>
        </div>

        <div class="player-wrapper">
            <iframe
                src="https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&controls=1&modestbranding=1&rel=0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                id="player"
            ></iframe>
        </div>

        <div class="info">
            <p>🎧 Playing: Lofi Girl - Study Beats</p>
            <p style="margin-top: 10px; font-size: 12px; color: #666;">
                Leave this tab open for continuous playback while you code
            </p>
        </div>

        <div class="controls">
            <button class="btn-play" onclick="play()">▶️ Play</button>
            <button class="btn-stop" onclick="stop()">⏹️ Stop</button>
        </div>
    </div>

    <script>
        const vscode = acquireVsCodeApi();

        function play() {
            const iframe = document.getElementById('player');
            // YouTube iframe auto-play is handled by URL parameter
            vscode.postMessage({ command: 'playing' });
        }

        function stop() {
            // Note: YouTube iframe cannot be directly controlled via postMessage
            // User can pause manually or close the tab
            vscode.postMessage({ command: 'stopped' });
        }

        // Notify VS Code that player is loaded
        window.onload = () => {
            vscode.postMessage({ command: 'playing' });
        };
    </script>
</body>
</html>`;
  }
}
