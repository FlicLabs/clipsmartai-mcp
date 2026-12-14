# ClipSmartAI MCP

Score video hooks, plan podcast clips, generate FFmpeg commands and compare AI clippers. The Node.js bridge forwards requests to the [hosted service](https://clipsmartai.com/mcp) over Streamable HTTP. No API key is required.

## Connect

Install in Claude Code from the plugin marketplace.

```text
/plugin install clipsmartai --marketplace FlicLabs/clipsmartai-mcp
```

Use `https://clipsmartai.com/api/mcp` in a remote MCP client. The repository includes [client configuration](.mcp.json), a [server card](https://clipsmartai.com/.well-known/mcp/server-card.json) and [registry metadata](server.json).

```sh
claude mcp add --transport http clipsmartai https://clipsmartai.com/api/mcp
```

For a stdio client with Node.js 18 or newer, run the bridge directly from GitHub.

```sh
npx -y github:FlicLabs/clipsmartai-mcp
```

## Tools

| Tool | What it does |
| --- | --- |
| `analyze_viral_hooks` | Suggest short clips and captions from a shareable transcript. Timings and scores are estimates. |
| `generate_ffmpeg_9x16` | Build an FFmpeg vertical crop command with optional loudness normalization. Review before running. |
| `compare_ai_clippers` | Compare published plan details for 22 editors and show the requested workload. |
| `clip_podcast_show` | Suggest hooks for a public podcast by name or RSS URL. Check transcript source and timing against audio. |
| `get_creator_program` | Check creator portal availability and return current public pricing and sponsorship offers. |

## Privacy and limits

Send only transcripts you have permission to share publicly. The service may save shareable analyses. Check estimated timings against the recording. Review FFmpeg overwrite options before running commands. See the [MCP privacy policy](https://clipsmartai.com/mcp#privacy) and [security policy](SECURITY.md).

## Skill and validation

```sh
npx -y skills add FlicLabs/clipsmartai-mcp --list
```

After cloning, run `npm test` to validate the manifests and test the live service. See [SKILL.md](skills/clipsmartai/SKILL.md) for the workflow.

[MIT license](LICENSE)
