# ClipSmartAI MCP

ClipSmartAI uses text cues to suggest cuts from transcripts or public podcasts. Paid AI suggests hooks and captions. The server returns text only.

Free previews need no key. $5 buys 25 AI credits for this server, with no subscription. Each successful AI request costs one credit. Failed requests are free. A timed-out request may still succeed. Check your balance before retrying.

[Review AI credits and recover a key](https://clipsmartai.com/api/mcp/access) · [Try a free preview](https://clipsmartai.com/mcp)

After checkout, store your key in your MCP client’s secret settings and configure it to send `Authorization: Bearer <key>`. Keep the key out of chat, tool inputs and URLs. Set `useCredit` to `true` only after the user approves spending one credit on that request.

For the local bridge, store the key in `CLIPSMARTAI_MCP_KEY`. The official endpoint is `https://clipsmartai.com/api/mcp`.

Cloudflare Workers AI processes paid inputs. Submit only material you have permission to share. Use `get_pricing` for terms and your key’s balance or `prepare_checkout` for a checkout link. Neither charges you.

Podcast directories receive search terms. Feed hosts receive requests for selected feeds. ClipSmartAI returns text without publishing it. Check estimated timings against the recording and review FFmpeg commands before running them.

## Tools

- `analyze_viral_hooks` — Preview transcript cuts using text cues. Paid AI suggests hooks and captions. Check estimated timings against the recording.
- `generate_ffmpeg_9x16` — Build a vertical FFmpeg clip command with optional loudness normalization. Review the command before running it.
- `compare_ai_clippers` — Compare published editor plans for a given workload. Verify prices before buying.
- `clip_podcast_show` — Preview cuts from a public podcast by name or HTTPS feed. Check any transcript excerpts or episode notes against the recording. Paid AI suggests hooks and captions.
- `get_creator_program` — Check creator portal availability and review published offers.
- `get_pricing` — Read the terms and check the balance of a supplied MCP key. This tool is free.
- `prepare_checkout` — Get a link to review 25 AI credits for $5. Only the user can complete checkout on Stripe.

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

## Privacy and verification

Vercel and Cloudflare process requests. Your client and hosting providers may retain network metadata. RSIO records tool counts and errors by broad client category, without inputs or access keys. The MCP handlers don’t save private drafts.

Stripe handles checkout. Save each key. Older keys keep their remaining credits. For 30 days after purchase, anyone using this browser profile with the site cookie can recover the latest key for this server. Clearing the cookie disables recovery here.

[Tool schemas](https://clipsmartai.com/.well-known/mcp/server-card.json) · [Registry manifest](https://clipsmartai.com/server.json) · [Data policy](https://clipsmartai.com/mcp#privacy)

`node index.js --self-test` checks discovery without spending a credit.

## Skill and validation

```sh
npx -y skills add FlicLabs/clipsmartai-mcp --list
```

After cloning, run `npm test` to validate the manifests and test the live service. See [SKILL.md](skills/clipsmartai/SKILL.md) for the workflow.

[MIT license](LICENSE)
