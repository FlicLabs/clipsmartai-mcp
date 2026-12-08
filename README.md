# ClipSmartAI MCP Server (`clipsmartai-mcp`)

Official **Model Context Protocol (MCP)** stdio & Streamable HTTP bridge for **[ClipSmartAI](https://clipsmartai.com/mcp)** — zero-login browser AI viral clip maker, public podcast RSS hook scorer, Hormozi kinetic caption studio (`9:16` / `1:1` / `16:9`, `-14 LUFS` WebAudio DSP), 11-language viral hook detector, FFmpeg cutlist builder, and 22-platform AI video clipper benchmark server.

## Remote Endpoint (Streamable HTTP)

- **Endpoint:** `https://clipsmartai.com/api/mcp`
- **Setup & Live Interactive Tester:** `https://clipsmartai.com/mcp`
- **Server Card:** `https://clipsmartai.com/.well-known/mcp.json`
- **API Catalog:** `https://clipsmartai.com/.well-known/api-catalog`
- **Markdown Search for Agents:** `https://clipsmartai.com/.well-known/search?q=opusclip+alternative`

## Quick Setup (Claude Desktop / Cursor / Codex / Windsurf / Claude Code)

Add to your MCP config (`claude_desktop_config.json`, `.cursor/mcp.json`, or Claude Code):

```json
{
  "mcpServers": {
    "clipsmartai": {
      "url": "https://clipsmartai.com/api/mcp"
    }
  }
}
```

Or run the zero-install Node stdio bridge directly from GitHub:

```bash
npx -y github:FlicLabs/clipsmartai-mcp
```

Verify connectivity anytime:

```bash
node index.js --self-test
```

## Available Tools (5)

1. **`clip_podcast_show`**: Searches any public podcast by show name or RSS feed URL, scores top 3 viral Shorts/Reels/TikTok hook moments, saves a shareable `/audit?id=...` card, and returns a 1-click **`/?podcast=...&audit=...`** deep-link straight into ClipSmartAI's 9:16 Audiogram MP4 Exporter + FFmpeg command.
2. **`analyze_viral_hooks`**: Scores viral short-form moments in any English, Spanish, Portuguese, French, German, Japanese, Korean, Turkish, Indonesian, Italian, or Hindi transcript and returns a shareable `https://clipsmartai.com/audit?id=...` Viral Hook Audit Card.
3. **`generate_ffmpeg_9x16`**: Returns a ready-to-run local FFmpeg `9:16` crop + `-14 LUFS` loudnorm command for Premiere, Resolve, or local automation.
4. **`compare_ai_clippers`**: Compares verified 2026 pricing, free tiers, watermark policies, and SRT/4K specs across ClipSmartAI, OpusClip, Submagic, CapCut, Descript, Vizard, Riverside, Klap, AutoClip, and 13 additional tools.
5. **`get_creator_program`**: Returns live Creator Partner Portal (`25%` lifetime recurring Stripe revenue share) details at `https://clipsmartai.com/creators` plus 4-output short overlay kits.

## Web Studio & Localized Endpoints

- Main AI Clip Studio (EN): [clipsmartai.com](https://clipsmartai.com/)
- MCP Setup & Playground: [clipsmartai.com/mcp](https://clipsmartai.com/mcp)
- Creator Partner Studio (`25%` Rev Share): [clipsmartai.com/creators](https://clipsmartai.com/creators)
- Unserved Alternatives: [autoclip-alternative](https://clipsmartai.com/autoclip-alternative) · [cutlabs-alternative](https://clipsmartai.com/cutlabs-alternative) · [opusclip-alternative](https://clipsmartai.com/opusclip-alternative)
- Native Localized AI Studios: [es](https://clipsmartai.com/es) · [pt](https://clipsmartai.com/pt) · [de](https://clipsmartai.com/de) · [fr](https://clipsmartai.com/fr) · [ja](https://clipsmartai.com/ja) · [ko](https://clipsmartai.com/ko) · [tr](https://clipsmartai.com/tr) · [id](https://clipsmartai.com/id) · [it](https://clipsmartai.com/it) · [hi](https://clipsmartai.com/hi)

## License

MIT — [ClipSmartAI](https://clipsmartai.com)
