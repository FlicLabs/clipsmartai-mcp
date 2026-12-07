# ClipSmartAI MCP Server (`clipsmartai-mcp`)

Official **Model Context Protocol (MCP)** stdio & Streamable HTTP bridge for **[ClipSmartAI](https://clipsmartai.com)** — zero-login browser-native AI viral clip maker, Hormozi kinetic caption studio (`9:16` / `1:1` / `16:9`, `-14 LUFS` WebAudio DSP), 11-language viral hook scoring, FFmpeg cutlist builder, and 22-platform AI video clipper benchmark server.

## Remote Endpoint (Streamable HTTP)

- **Endpoint:** `https://clipsmartai.com/api/mcp`
- **Server Card:** `https://clipsmartai.com/.well-known/mcp.json`
- **API Catalog:** `https://clipsmartai.com/.well-known/api-catalog`
- **Markdown Search for Agents:** `https://clipsmartai.com/.well-known/search?q=opusclip+alternative`

## Quick Setup (Claude Desktop / Cursor / Windsurf / Claude Code)

Add to your MCP config (`claude_desktop_config.json`, `.cursor/mcp.json`, or Claude Code):

```json
{
  "mcpServers": {
    "clipsmartai": {
      "command": "node",
      "args": ["/path/to/clipsmartai-mcp/index.js"]
    }
  }
}
```

Or connect any remote MCP client directly to:

```text
https://clipsmartai.com/api/mcp
```

## Available Tools

1. **`analyze_viral_hooks`**: Scores viral short-form moments in any English, Spanish, Portuguese, French, German, Japanese, Korean, Turkish, Indonesian, Italian, or Hindi transcript and returns a shareable `https://clipsmartai.com/audit?id=...` Viral Hook Audit Card.
2. **`generate_ffmpeg_9x16`**: Returns a ready-to-run local FFmpeg `9:16` crop + `-14 LUFS` loudnorm command for Premiere, Resolve, or local automation.
3. **`compare_ai_clippers`**: Compares verified 2026 pricing, free tiers, watermark policies, and SRT/4K specs across ClipSmartAI, OpusClip, Submagic, CapCut, Descript, Vizard, Riverside, Klap, AutoClip, and 13 additional tools.
4. **`get_creator_program`**: Returns live Creator Partner Portal (`25%` lifetime recurring Stripe revenue share) details at `https://clipsmartai.com/creators` plus 4-output short overlay kits.

## Web Studio & Localized Endpoints

- Main AI Clip Studio (EN): [clipsmartai.com](https://clipsmartai.com/)
- Creator Partner Studio (`25%` Rev Share): [clipsmartai.com/creators](https://clipsmartai.com/creators)
- Unserved Alternatives: [autoclip-alternative](https://clipsmartai.com/autoclip-alternative) · [cutlabs-alternative](https://clipsmartai.com/cutlabs-alternative) · [opusclip-alternative](https://clipsmartai.com/opusclip-alternative)
- Native Localized AI Studios: [es](https://clipsmartai.com/es) · [pt](https://clipsmartai.com/pt) · [de](https://clipsmartai.com/de) · [fr](https://clipsmartai.com/fr) · [ja](https://clipsmartai.com/ja) · [ko](https://clipsmartai.com/ko) · [tr](https://clipsmartai.com/tr) · [id](https://clipsmartai.com/id) · [it](https://clipsmartai.com/it) · [hi](https://clipsmartai.com/hi)

## License

MIT — [ClipSmartAI](https://clipsmartai.com)
