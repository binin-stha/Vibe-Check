import * as vscode from 'vscode';

export class StatusBarManager {
  private statusBarItem: vscode.StatusBarItem;
  private currentVibeScore = 100;

  constructor() {
    this.statusBarItem = vscode.window.createStatusBarItem(
      vscode.StatusBarAlignment.Right,
      100
    );
    this.statusBarItem.name = 'Vibe Check';
    this.statusBarItem.command = 'vibe-check.resetStress';
    this.updateVibeScore(100);
    this.statusBarItem.show();
  }

  public updateVibeScore(score: number) {
    this.currentVibeScore = Math.max(0, Math.min(100, score));
    const color = this.currentVibeScore > 50 ? '#22b14c' : '#ff6b6b';
    const emoji = this.getEmoji(this.currentVibeScore);
    
    this.statusBarItem.text = `${emoji} Vibe: ${this.currentVibeScore}%`;
    this.statusBarItem.backgroundColor = new vscode.ThemeColor(
      this.currentVibeScore > 50 ? 'statusBar.background' : 'statusBar.background'
    );
    this.statusBarItem.tooltip = `Vibe Score: ${this.currentVibeScore}%\nClick to reset stress`;
  }

  private getEmoji(score: number): string {
    if (score >= 90) return '😎';
    if (score >= 75) return '😊';
    if (score >= 50) return '😐';
    if (score >= 25) return '😰';
    return '😱';
  }

  public dispose() {
    this.statusBarItem.dispose();
  }
}
