import * as vscode from 'vscode';

export class LoFiController {
  private isPlaying = false;

  /**
   * Open YouTube Lo-Fi player in default browser (Brave, Safari, etc.)
   */
  public async openLoFiPlayer(): Promise<void> {
    try {
      const youtubeUrl = vscode.Uri.parse('https://www.youtube.com/watch?v=jfKfPfyJRdk');
      await vscode.env.openExternal(youtubeUrl);
      this.isPlaying = true;
    } catch (error) {
      vscode.window.showErrorMessage('Failed to open Lo-Fi player in browser');
    }
  }

  /**
   * Play Lo-Fi (opens in browser)
   */
  public async play(): Promise<void> {
    await this.openLoFiPlayer();
  }

  /**
   * Stop Lo-Fi playback
   */
  public stop(): void {
    this.isPlaying = false;
  }

  /**
   * Check if Lo-Fi is currently playing
   */
  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

}
