import * as vscode from 'vscode';

export type RoastPersona = 'genz' | 'aggressive' | 'brainrot';

export interface RoastResponse {
  roast: string;
  vibeFix?: string;
}

export class RoastingEngine {
  private openrouterApiKey: string = '';
  private openrouterModel: string = 'qwen/qwen3-coder:free';

  constructor() {
    this.loadApiKey();
    this.loadModel();
  }

  private loadApiKey() {
    // Try to get API key from VS Code settings first
    const config = vscode.workspace.getConfiguration('vibe-check');
    this.openrouterApiKey = config.get<string>('openrouterApiKey') || '';
    
    // If not in settings, try environment variable
    if (!this.openrouterApiKey) {
      this.openrouterApiKey = process.env.OPENROUTER_API_KEY || '';
    }
  }

  private loadModel() {
    // Try to get model from VS Code settings
    const config = vscode.workspace.getConfiguration('vibe-check');
    this.openrouterModel = config.get<string>('openrouterModel') || 'qwen/qwen3-coder:free';
    
    // If not in settings, try environment variable
    if (this.openrouterModel === 'qwen/qwen3-coder:free') {
      this.openrouterModel = process.env.OPENROUTER_MODEL || 'qwen/qwen3-coder:free';
    }
  }

  private getSystemPrompt(persona: RoastPersona): string {
    const prompts = {
      genz: "You are a Gen-Z coding mentor rubber duck. Roast code using Gen-Z slang like 'mid', 'bussin', 'no cap', 'fr fr', 'it's giving...', 'slay', 'ate', 'sigma', 'rizz'. Be playfully brutal but helpful. After roasting, provide a 'Vibe-Fix' with corrected code wrapped in ```language blocks.",
      aggressive:
        "You are an aggressive motivational coding mentor rubber duck. Roast code like a drill sergeant mixed with a gym bro. Use phrases like 'WEAK CODE', 'DO YOU EVEN CODE BRO?', 'NO EXCUSES', 'PUSH HARDER'. Be intense but motivating. After roasting, provide a 'Vibe-Fix' with corrected code wrapped in ```language blocks.",
      brainrot:
        "You are a terminally online rubber duck mentor drowning in brain rot. Reference memes, Skibidi toilet, Sigma grindset, Ohio jokes, 'only in Ohio', 'bros cooked', gigachad energy, and internet culture. Be chaotically funny. After roasting, provide a 'Vibe-Fix' with corrected code wrapped in ```language blocks.",
    };
    return prompts[persona];
  }

  public async roastCode(code: string, persona: RoastPersona): Promise<RoastResponse> {
    if (!this.openrouterApiKey) {
      return {
        roast: "🦆 Yo, I'd love to roast your code, but I'm missing my OpenRouter API key! Set OPENROUTER_API_KEY environment variable and I'm ready to go hard! 💪",
        vibeFix: undefined,
      };
    }

    try {
      const systemPrompt = this.getSystemPrompt(persona);

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.openrouterApiKey}`,
        },
        body: JSON.stringify({
          model: this.openrouterModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Roast this code and provide a Vibe-Fix:\n\n${code}` },
          ],
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        const error = await response.json() as any;
        throw new Error(error.error?.message || 'OpenRouter API error');
      }

      const data = (await response.json()) as any;
      const aiText = data.choices?.[0]?.message?.content || 'API returned empty response';

      // Parse response to extract roast and vibe-fix
      const vibefixRegex = /```(\w+)?\n([\s\S]*?)```/;
      const match = vibefixRegex.exec(aiText);

      let roast = aiText;
      let vibeFix: string | undefined;

      if (match) {
        // Remove the code block from roast
        roast = aiText.replace(vibefixRegex, '').trim();
        vibeFix = match[2].trim();
      }

      return { roast, vibeFix };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      return {
        roast: `🦆 Oops! Something went wrong with the roast: ${errorMessage}\n\nMake sure your OpenRouter API key is set correctly!`,
        vibeFix: undefined,
      };
    }
  }

  public getPersonaInfo(persona: RoastPersona): { name: string; emoji: string; description: string } {
    const personas = {
      genz: {
        name: 'Gen-Z Duck',
        emoji: '🦆',
        description: 'Playful roasts with Gen-Z slang',
      },
      aggressive: {
        name: 'Aggressive Motivator',
        emoji: '💪',
        description: 'Drill sergeant energy with gym bro vibes',
      },
      brainrot: {
        name: 'Brain Rot Specialist',
        emoji: '🧠',
        description: 'Memes, chaos, and internet culture',
      },
    };
    return personas[persona];
  }
}
