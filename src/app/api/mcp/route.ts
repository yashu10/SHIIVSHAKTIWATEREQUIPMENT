import { CONTACT, PRICING_NOTE, SITE_NAME, machines, searchMachines } from "../../../lib/siteContent";

/**
 * A small, read-only MCP server (Streamable HTTP, stateless).
 * It only returns information that is already public on the website.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const SERVER_INFO = { name: "shiv-shakti-water-equipment", title: SITE_NAME, version: "1.0.0" };
const MAX_BODY = 20_000;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
  "Cache-Control": "no-store",
};

const TOOLS = [
  {
    name: "search_machines",
    description: "Search the machine catalogue by keyword. Leave query empty to list all machines.",
    inputSchema: { type: "object", properties: { query: { type: "string" } } },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_machine",
    description: "Get the overview and specifications of one machine, using the slug returned by search_machines.",
    inputSchema: { type: "object", properties: { slug: { type: "string" } }, required: ["slug"] },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_contact_details",
    description: "Get phone, WhatsApp, email, address and how pricing works.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
  },
];

const text = (data: unknown, isError = false) => ({ content: [{ type: "text", text: JSON.stringify(data) }], isError });

function callTool(name: unknown, args: Record<string, unknown>) {
  if (name === "search_machines") {
    const query = typeof args.query === "string" ? args.query.slice(0, 200) : "";
    return text(searchMachines(query).map(({ slug, name: n, category, tagline, url }) => ({ slug, name: n, category, tagline, url })));
  }
  if (name === "get_machine") {
    const machine = machines.find((m) => m.slug === args.slug);
    return machine ? text(machine) : text({ error: "No machine with that slug. Use search_machines first." }, true);
  }
  if (name === "get_contact_details") return text({ ...CONTACT, pricing: PRICING_NOTE });
  return null;
}

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: CORS });
const rpcError = (id: unknown, code: number, message: string, status = 200) =>
  json({ jsonrpc: "2.0", id: id ?? null, error: { code, message } }, status);

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return rpcError(null, -32600, "Request too large", 413);

  let msg: { jsonrpc?: string; id?: unknown; method?: string; params?: Record<string, unknown> };
  try {
    msg = JSON.parse(raw);
  } catch {
    return rpcError(null, -32700, "Parse error", 400);
  }
  if (!msg || Array.isArray(msg) || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return rpcError(null, -32600, "Invalid request", 400);
  }

  const { id, method, params = {} } = msg;
  if (id === undefined) return new Response(null, { status: 202, headers: CORS }); // notification
  const ok = (result: unknown) => json({ jsonrpc: "2.0", id, result });

  switch (method) {
    case "initialize": {
      const asked = String(params.protocolVersion ?? "");
      return ok({
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: "Read-only information about Shiv Shakti's bottling and water treatment machinery.",
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: TOOLS });
    case "tools/call": {
      const result = callTool(params.name, (params.arguments as Record<string, unknown>) ?? {});
      return result ? ok(result) : rpcError(id, -32602, "Unknown tool");
    }
    default:
      return rpcError(id, -32601, "Method not found");
  }
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
