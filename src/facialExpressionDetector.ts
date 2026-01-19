import * as vscode from 'vscode';

export interface FacialExpression {
  stress: number;
  anger: number;
  confusion: number;
  sadness: number;
  eyeStrain: number;
  overall: number;
}

export class FacialExpressionDetector {
  private isDetecting = false;
  private lastExpression: FacialExpression = {
    stress: 0,
    anger: 0,
    confusion: 0,
    sadness: 0,
    eyeStrain: 0,
    overall: 0,
  };

  private onExpressionChangeEmitter = new vscode.EventEmitter<FacialExpression>();
  public onExpressionChange = this.onExpressionChangeEmitter.event;

  constructor(private sensitivity: number = 1.0) {}

  /**
   * Facial detection is handled via WebView, not Node backend
   * This is a stub for integration with the extension
   */
  public async startDetection(): Promise<boolean> {
    try {
      this.isDetecting = true;
      vscode.window.showInformationMessage('📷 Facial detection enabled (WebView-based)');
      return true;
    } catch (error) {
      console.error('Facial detection error:', error);
      return false;
    }
  }

  public stopDetection(): void {
    this.isDetecting = false;
  }

  /**
   * Update expression from WebView camera module
   */
  public updateFromWebView(expression: FacialExpression): void {
    this.lastExpression = expression;
    this.onExpressionChangeEmitter.fire(this.lastExpression);
  }

  public getLastExpression(): FacialExpression {
    return this.lastExpression;
  }

  public setSensitivity(newSensitivity: number): void {
    this.sensitivity = Math.max(0.1, Math.min(3.0, newSensitivity));
  }

  public isActive(): boolean {
    return this.isDetecting;
  }
}
