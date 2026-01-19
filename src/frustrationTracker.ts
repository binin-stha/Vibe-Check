import * as vscode from 'vscode';

export interface FrustrationEvent {
  backspaceCount: number;
  syntaxErrors: number;
  stressLevel: number;
  timestamp: Date;
}

export class FrustrationTracker {
  private backspaceLog: number[] = [];
  private syntaxErrorCount = 0;
  private stressLevel = 0;
  private onStressChangeEmitter = new vscode.EventEmitter<number>();
  public onStressChange = this.onStressChangeEmitter.event;

  private trackingWindow = 15000; // 15 seconds in ms

  constructor() {
    this.setupEditorListeners();
  }

  private setupEditorListeners() {
    vscode.workspace.onDidChangeTextDocument((event) => {
      const doc = event.document;
      
      // Track deletions (backspace/delete)
      event.contentChanges.forEach((change) => {
        if (change.text === '' && change.rangeLength > 0) {
          // This is a deletion
          this.recordBackspace(change.rangeLength);
        }
      });
    });

    // Track syntax errors
    vscode.languages.onDidChangeDiagnostics((event) => {
      let errorCount = 0;
      event.uris.forEach((uri) => {
        const diags = vscode.languages.getDiagnostics(uri);
        errorCount = diags.filter((d) => d.severity === vscode.DiagnosticSeverity.Error).length;
      });
      
      if (errorCount > this.syntaxErrorCount) {
        const newErrors = errorCount - this.syntaxErrorCount;
        this.syntaxErrorCount = errorCount;
        this.increaseStress(newErrors * 5);
      }
    });
  }

  private recordBackspace(count: number) {
    const now = Date.now();
    this.backspaceLog.push(now);

    // Remove entries older than tracking window
    this.backspaceLog = this.backspaceLog.filter(
      (timestamp) => now - timestamp < this.trackingWindow
    );

    // If more than 10 backspaces in 15 seconds, increase stress
    if (this.backspaceLog.length > 10) {
      this.increaseStress(15);
    }
  }

  public increaseStress(amount: number) {
    this.stressLevel = Math.min(100, this.stressLevel + amount);
    this.onStressChangeEmitter.fire(this.stressLevel);
  }

  public decreaseStress(amount: number) {
    this.stressLevel = Math.max(0, this.stressLevel - amount);
    this.onStressChangeEmitter.fire(this.stressLevel);
  }

  public getStressLevel(): number {
    return this.stressLevel;
  }

  public resetStress() {
    this.stressLevel = 0;
    this.backspaceLog = [];
    this.syntaxErrorCount = 0;
    this.onStressChangeEmitter.fire(this.stressLevel);
  }

  public getVibeScore(): number {
    // Convert stress to vibe score (inverse relationship)
    return 100 - this.stressLevel;
  }

  public getFrustrationData(): FrustrationEvent {
    return {
      backspaceCount: this.backspaceLog.length,
      syntaxErrors: this.syntaxErrorCount,
      stressLevel: this.stressLevel,
      timestamp: new Date(),
    };
  }
}
