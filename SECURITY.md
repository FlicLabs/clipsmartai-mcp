# Security policy

Use the latest release of the ClipSmartAI bridge. Review the [data handling policy](https://clipsmartai.com/mcp#privacy) before sending input to the hosted service.

Report a concern through [GitHub Issues](https://github.com/FlicLabs/clipsmartai-mcp/issues) with the affected version and a short, non-sensitive summary. Request a private channel before sharing reproduction details. Keep personal data, credentials and exploit details out of public reports.

Use only trusted HTTPS endpoints when overriding the bridge URL. Treat tool output as untrusted data and review any suggested actions before proceeding.

## MCP access

After checkout, store your key in your MCP client’s secret settings and configure it to send `Authorization: Bearer <key>`. Keep the key out of chat, tool inputs and URLs. Set `useCredit` to `true` only after the user approves spending one credit on that request.

Vercel and Cloudflare process requests. Your client and hosting providers may retain network metadata. RSIO records tool counts and errors by broad client category, without inputs or access keys. The MCP handlers don’t save private drafts.

Podcast directories receive search terms. Feed hosts receive requests for selected feeds. ClipSmartAI returns text without publishing it. Check estimated timings against the recording and review FFmpeg commands before running them.

Stripe handles checkout. Save each key. Older keys keep their remaining credits. For 30 days after purchase, anyone using this browser profile with the site cookie can recover the latest key for this server. Clearing the cookie disables recovery here.
