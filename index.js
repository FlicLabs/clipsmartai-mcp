#!/usr/bin/env node
/**
 * ClipSmartAI Official MCP Stdio Bridge (Streamable HTTP -> https://clipsmartai.com/api/mcp)
 * Zero-dependency Node 18+ stdio-to-HTTP JSON-RPC 2.0 client for Claude Desktop, Cursor, Windsurf, Codex, and OpenAI Agents.
 */

import readline from "node:readline";

const MCP_ENDPOINT = process.env.CLIPSMARTAI_MCP_URL || "https://clipsmartai.com/api/mcp";
const PKG_VERSION = "1.9.2";

async function forwardRpc(payload) {
  const res = await fetch(MCP_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
      "User-Agent": `clipsmartai-mcp/${PKG_VERSION}`,
    },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${MCP_ENDPOINT}: ${text.slice(0, 240)}`);
  }
  return text ? JSON.parse(text) : null;
}

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  process.stdout.write(
    `clipsmartai-mcp v${PKG_VERSION}\nStdio JSON-RPC 2.0 bridge to ${MCP_ENDPOINT}\nDocs & privacy: https://clipsmartai.com/mcp\nFlags: --self-test | --help\n`
  );
  process.exit(0);
}

if (process.argv.includes("--self-test")) {
  (async () => {
    const init = await forwardRpc({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "self-test", version: PKG_VERSION } },
    });
    const list = await forwardRpc({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
    const tools = (list?.result?.tools || []).map((t) => t.name);
    if (!init?.result?.serverInfo || !tools.includes("generate_ffmpeg_9x16")) throw new Error("Incomplete MCP response");
    const call = await forwardRpc({
      jsonrpc: "2.0", id: 3, method: "tools/call",
      params: { name: "compare_ai_clippers", arguments: {} },
    });
    if (!call?.result?.structuredContent?.tools?.length) throw new Error("Empty clipper catalog");
    process.stdout.write(`${JSON.stringify({ ok: Boolean(init?.result?.serverInfo), endpoint: MCP_ENDPOINT, tools })}\n`);
  })().catch((err) => {
    process.stderr.write(`${err?.message || "self-test failed"}\n`);
    process.exit(1);
  });
} else {
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let req;
    try {
      req = JSON.parse(trimmed);
    } catch (err) {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: `Parse error: ${err.message}` } })}\n`
      );
      return;
    }

    // Notifications carry no id and expect no response
    if (req.id === undefined || req.id === null) {
      return;
    }

    try {
      if (req.method === "ping") {
        process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id: req.id, result: {} })}\n`);
        return;
      }
      const out = await forwardRpc(req);
      if (out) {
        out.id = req.id;
        process.stdout.write(`${JSON.stringify(out)}\n`);
      }
    } catch (err) {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: "2.0", id: req.id, error: { code: -32000, message: err?.message || "MCP bridge error" } })}\n`
      );
    }
  });
}
