## Vibe Check Configuration Guide

### VS Code Settings

Add these to your `.vscode/settings.json` to customize Vibe Check:

```json
{
  "vibe-check.geminiApiKey": "YOUR_API_KEY_HERE",
  "vibe-check.stressThreshold": 100,
  "vibe-check.backspaceThreshold": 10,
  "vibe-check.trackingWindow": 15000,
  "vibe-check.enableAutoMessages": true,
  "vibe-check.stressDecayRate": 2,
  "vibe-check.stressDecayInterval": 5000
}
```

### Configuration Options

| Setting | Default | Type | Description |
|---------|---------|------|-------------|
| `geminiApiKey` | `""` | string | Google Gemini API key for AI features |
| `stressThreshold` | `100` | number | Stress level that triggers Vibe Break |
| `backspaceThreshold` | `10` | number | Number of backspaces in tracking window to increase stress |
| `trackingWindow` | `15000` | number | Time window for tracking backspaces (ms) |
| `enableAutoMessages` | `true` | boolean | Show AI auto-messages based on stress level |
| `stressDecayRate` | `2` | number | Percentage of stress to reduce per interval |
| `stressDecayInterval` | `5000` | number | Time between stress decay ticks (ms) |

### Getting Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key and add it to your settings
4. Vibe Check will automatically use it for enhanced AI responses

### Environment Variables

You can also set the API key via environment variables:

```bash
export VIBE_CHECK_API_KEY="your_key_here"
```

Or in your shell profile:

```bash
echo 'export VIBE_CHECK_API_KEY="your_key_here"' >> ~/.bashrc
```

## Customization Tips

### Adjust Stress Sensitivity
- Increase `backspaceThreshold` for less sensitive tracking
- Decrease `stressDecayRate` to keep stress longer

### Fine-tune Vibe Break Trigger
- Lower `stressThreshold` to trigger more frequent breaks
- Increase `trackingWindow` to track over longer periods

### Disable Certain Features
- Set `enableAutoMessages` to `false` to disable AI-driven support messages
- Remove API key to use demo/fallback responses

## Troubleshooting

### AI Features Not Working
1. Check that API key is correctly set
2. Verify internet connection
3. Check browser console for errors (Ctrl+Shift+I)
4. Try falling back to demo mode (remove API key)

### Stress Not Increasing
1. Try more rapid backspaces
2. Introduce syntax errors to the code
3. Check `backspaceThreshold` setting

### Extension Not Starting
1. Reload VS Code window (Cmd+R on macOS)
2. Check Extension output tab for errors
3. Ensure TypeScript compilation succeeded

## Tips for Best Experience

1. **Keep API key secret** - Don't commit it to version control
2. **Use GitHub Copilot** - Pair with Copilot for maximum effectiveness
3. **Take breaks** - Don't ignore Vibe Break suggestions!
4. **Customize colors** - Feel free to modify CSS in source files
5. **Share your vibes** - Let developers know about Vibe Check!

## Support

For issues or feature requests, visit the GitHub repository or open an issue in VS Code's extension marketplace.

---

**Keep coding, keep vibing! 🧘‍♀️✨**
