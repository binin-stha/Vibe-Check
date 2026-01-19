import * as vscode from 'vscode';

export interface SyntaxMetrics {
  errorCount: number;
  warningCount: number;
  errorSpike: boolean;
  stressLevel: number;
}

export class SyntaxErrorMonitor {
  private lastErrorCount = 0;
  private errorHistory: number[] = [];
  private maxHistorySize = 10;
  private errorThreshold = 3;

  private onErrorChangeEmitter = new vscode.EventEmitter<SyntaxMetrics>();
  public onErrorChange = this.onErrorChangeEmitter.event;

  constructor() {
    // Subscribe to diagnostic changes
    vscode.languages.onDidChangeDiagnostics((event: vscode.DiagnosticChangeEvent) => {
      this.analyzeDiagnostics(event);
    });
  }

  /**
   * Analyze diagnostics from all open documents
   */
  private analyzeDiagnostics(event: vscode.DiagnosticChangeEvent): void {
    let totalErrors = 0;
    let totalWarnings = 0;

    // Count errors and warnings across all URIs
    event.uris.forEach((uri: vscode.Uri) => {
      const diagnostics = vscode.languages.getDiagnostics(uri);
      diagnostics.forEach((diag: vscode.Diagnostic) => {
        if (diag.severity === vscode.DiagnosticSeverity.Error) {
          totalErrors++;
        } else if (diag.severity === vscode.DiagnosticSeverity.Warning) {
          totalWarnings++;
        }
      });
    });

    const metrics = this.calculateMetrics(totalErrors, totalWarnings);
    this.onErrorChangeEmitter.fire(metrics);
  }

  /**
   * Calculate stress metrics from error counts
   */
  private calculateMetrics(errorCount: number, warningCount: number): SyntaxMetrics {
    this.errorHistory.push(errorCount);
    if (this.errorHistory.length > this.maxHistorySize) {
      this.errorHistory.shift();
    }

    const errorSpike = errorCount > this.lastErrorCount + this.errorThreshold;
    const errorStress = Math.min(100, errorCount * 5);
    const spikeBonus = errorSpike ? 30 : 0;
    const stressLevel = Math.min(100, errorStress + spikeBonus);

    this.lastErrorCount = errorCount;

    return {
      errorCount,
      warningCount,
      errorSpike,
      stressLevel,
    };
  }

  /**
   * Get current metrics
   */
  public getCurrentMetrics(): SyntaxMetrics {
    const diagnostics = vscode.languages.getDiagnostics();
    let totalErrors = 0;
    let totalWarnings = 0;

    diagnostics.forEach(([_uri, diags]: [vscode.Uri, vscode.Diagnostic[]]) => {
      diags.forEach((diag: vscode.Diagnostic) => {
        if (diag.severity === vscode.DiagnosticSeverity.Error) {
          totalErrors++;
        } else if (diag.severity === vscode.DiagnosticSeverity.Warning) {
          totalWarnings++;
        }
      });
    });

    return this.calculateMetrics(totalErrors, totalWarnings);
  }

  /**
   * Set custom error threshold
   */
  public setErrorThreshold(threshold: number): void {
    this.errorThreshold = Math.max(1, threshold);
  }
}
