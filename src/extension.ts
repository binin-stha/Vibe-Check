import * as vscode from 'vscode';
import { FrustrationTracker } from './frustrationTracker';
import { VibeBreakManager } from './vibeBreakManager';
import { AIMentorProvider } from './aiMentor';
import { StatusBarManager } from './statusBar';

let frustrationTracker: FrustrationTracker;
let vibeBreakManager: VibeBreakManager;
let statusBarManager: StatusBarManager;
let aiMentorProvider: AIMentorProvider;

export function activate(context: vscode.ExtensionContext) {
	console.log('Vibe Check activated! 🧘‍♀️');

	// Initialize components
	frustrationTracker = new FrustrationTracker();
	vibeBreakManager = new VibeBreakManager(context.extensionUri);
	statusBarManager = new StatusBarManager();
	aiMentorProvider = new AIMentorProvider(context.extensionUri);

	// Register sidebar provider
	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider(
			AIMentorProvider.viewType,
			aiMentorProvider
		)
	);

	// Listen to stress level changes
	frustrationTracker.onStressChange((stressLevel) => {
		console.log(`Stress Level: ${stressLevel}%`);
		
		// Update status bar with vibe score
		const vibeScore = 100 - stressLevel;
		statusBarManager.updateVibeScore(vibeScore);

		// Update AI mentor with frustration data
		aiMentorProvider.updateWithFrustrationData(stressLevel);

		// Trigger Vibe Break at 100% stress
		if (stressLevel >= 100) {
			vscode.window.showInformationMessage(
				'🚨 Stress Level Critical! Taking a Vibe Break... 🧘',
				{ modal: true }
			);
			vibeBreakManager.showVibeBreak();
			frustrationTracker.resetStress();
		}
	});

	// Register commands
	const openVibeBreakCmd = vscode.commands.registerCommand(
		'vibe-check.openVibeBreak',
		() => {
			vibeBreakManager.showVibeBreak();
		}
	);

	const resetStressCmd = vscode.commands.registerCommand(
		'vibe-check.resetStress',
		() => {
			frustrationTracker.resetStress();
			vscode.window.showInformationMessage('✨ Stress reset! You got this! 💜');
		}
	);

	context.subscriptions.push(openVibeBreakCmd, resetStressCmd);

	// Auto-decrease stress over time (natural relaxation)
	const stressDecayInterval = setInterval(() => {
		if (frustrationTracker.getStressLevel() > 0) {
			frustrationTracker.decreaseStress(2);
		}
	}, 5000); // Every 5 seconds

	context.subscriptions.push({
		dispose: () => clearInterval(stressDecayInterval),
	});

	vscode.window.showInformationMessage('Vibe Check is watching your coding vibes! 👁️‍🗨️');
}

export function deactivate() {
	vibeBreakManager?.dispose();
	statusBarManager?.dispose();
}
