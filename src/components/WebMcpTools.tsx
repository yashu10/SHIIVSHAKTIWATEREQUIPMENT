"use client";

import { useEffect } from "react";
import { useUI } from "../context/UIContext";

/**
 * WebMCP: offers a few tools to AI agents running inside the visitor's browser.
 * Does nothing in browsers without navigator.modelContext. Nothing here sends data:
 * the quote tool only opens the form, the visitor fills it and presses submit.
 */

type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, string>) => Promise<{ content: { type: "text"; text: string }[] }>;
};
type ModelContext = { registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => unknown };

type Machine = { slug: string; name: string; category: string; tagline: string; url: string };
type Catalog = { machines: Machine[]; contact: Record<string, string>; pricing: string };

const reply = (data: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(data) }] });

// the catalogue is fetched only when an agent actually uses a tool
const loadCatalog = async (): Promise<Catalog> => (await fetch("/catalog.json")).json();

export function WebMcpTools() {
  const { openLeadPopup } = useUI();

  useEffect(() => {
    const context =
      (navigator as Navigator & { modelContext?: ModelContext }).modelContext ??
      (document as Document & { modelContext?: ModelContext }).modelContext;
    if (!context?.registerTool) return;

    const controller = new AbortController();
    const tools: Tool[] = [
      {
        name: "search_machines",
        description: "Search Shiv Shakti's bottling, filling, R.O. and packaging machines by keyword.",
        inputSchema: { type: "object", properties: { query: { type: "string", description: "For example: water filling" } } },
        execute: async ({ query = "" }) => {
          const words = query.toLowerCase().split(/\s+/).filter(Boolean);
          const { machines } = await loadCatalog();
          return reply(
            machines.filter((m) => words.every((w) => `${m.name} ${m.category} ${m.tagline}`.toLowerCase().includes(w)))
          );
        },
      },
      {
        name: "get_contact_details",
        description: "Get Shiv Shakti's phone, WhatsApp, email, address and pricing information.",
        inputSchema: { type: "object", properties: {} },
        execute: async () => {
          const { contact, pricing } = await loadCatalog();
          return reply({ ...contact, pricing });
        },
      },
      {
        name: "open_quote_form",
        description: "Open the quotation request form on the page so the visitor can fill it in and submit it.",
        inputSchema: { type: "object", properties: {} },
        execute: async () => {
          openLeadPopup("quote");
          return reply({ opened: true, note: "The visitor must fill in and submit the form." });
        },
      },
    ];

    for (const tool of tools) {
      try {
        context.registerTool(tool, { signal: controller.signal });
      } catch {
        // already registered, or an older draft of the API
      }
    }
    return () => controller.abort();
  }, [openLeadPopup]);

  return null;
}
