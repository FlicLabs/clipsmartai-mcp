#!/usr/bin/env node
/**
 * ClipSmartAI Official MCP Stdio Bridge (Streamable HTTP -> https://clipsmartai.com/api/mcp)
 * Zero-dependency Node 18+ stdio-to-HTTP JSON-RPC 2.0 client for Claude Desktop, Cursor, Windsurf, and OpenAI Agents.
 */

import readline from "node:readline";

const MCP_ENDPOINT = process.env.CLIPSMARTAI_MCP_URL || "https://clipsmartai.com/api/mcp";

async function forwardRpc(payload) {
  const res = await fetch(MCP_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "User-Agent": "clipsmartai-mcp/1.0.0",
    },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${MCP_ENDPOINT}: ${text.slice(0, 240)}`);
  }
  return text ? JSON.parse(text) : null;
}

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
