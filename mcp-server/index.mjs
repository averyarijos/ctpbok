#!/usr/bin/env node
// CTPBOK MCP server — zero-dependency Model Context Protocol server (stdio).
// Exposes the Critical Technical Pluralism Body of Knowledge corpus to MCP
// clients (Claude Desktop, Cursor, and other MCP hosts) as searchable tools.
// Data is fetched from the published web edition, so the server always serves
// the current corpus without bundling a copy. Override with CTPBOK_BASE_URL.
import readline from "node:readline";

const BASE = (process.env.CTPBOK_BASE_URL || "https://ctpbok.org/").replace(/\/?$/, "/");
const cache = new Map();
async function fetchJSON(path) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`Fetch failed for ${path}: HTTP ${res.status}`);
  const data = await res.json();
  cache.set(path, data);
  return data;
}
const text = (s) => ({ content: [{ type: "text", text: s }] });
const norm = (s) => String(s || "").toLowerCase();

async function searchIndex() { return fetchJSON("search.json"); }

const TOOLS = [
  { name: "ctpbok_info", description: "What the CTPBOK is, its architecture (8 domains, 64 components, 143 operations, Section 11 comparative traditions, Section 12 constitutive reconfiguration), version and citation. Start here.",
    inputSchema: { type: "object", properties: {} },
    run: async () => text(`Critical Technical Pluralism Body of Knowledge (CTPBOK), by Avery Rijos. A standardized methodological reference system for selecting, combining, evaluating, and revising intellectual operations according to the uncertainty blocking judgment. Architecture: 8 domains (§§1.0-8.0), 64 components, 143 operations, applied synthesis (§9.0), tools and techniques (§10.0), comparative analysis of 73 intellectual traditions (§11.0, v3.1 draft), constitutive reconfiguration and meta-methodological adjudication of every Section 11 reciprocal criticism (§12.0, draft for authorial review; retention/revision/supersession outcomes, register at §12.11), cross-referenced glossary cross-referenced glossary in 18 schools of thought. Version 3.0 is the authoritative published edition, CC BY 4.0, DOI 10.5281/zenodo.25776736. Web edition: ${BASE} Use search_ctpbok to find material, get_page to read it, get_glossary_term for definitions, list_traditions/get_tradition for Section 11, list_adjudications/get_adjudication for Section 12.`) },
  { name: "search_ctpbok", description: "Full-text search across every CTPBOK article, including Section 11 tradition analyses and Section 12 adjudications. Returns titles, URLs, and snippets.",
    inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "number", description: "Max results (default 10)" } }, required: ["query"] },
    run: async ({ query, limit = 10 }) => {
      const idx = await searchIndex(); const terms = norm(query).split(/\s+/).filter(Boolean);
      const scored = idx.map(p => { const t = norm(p.title), c = norm(p.content);
        let s = 0; for (const w of terms) { if (t.includes(w)) s += 5; s += Math.min(10, c.split(w).length - 1); }
        return { p, s }; }).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, limit);
      if (!scored.length) return text(`No results for "${query}".`);
      return text(scored.map(({ p }) => {
        const c = p.content || ""; const i = Math.max(0, norm(c).indexOf(terms[0]) - 120);
        return `## ${p.title}\n${BASE}${p.url}\n${c.slice(i, i + 400).trim()}…`;
      }).join("\n\n"));
    } },
  { name: "get_page", description: "Read a full CTPBOK page by its URL path (e.g. 1-7-epistemic-warrant.html or tradition-pragmatism.html).",
    inputSchema: { type: "object", properties: { url: { type: "string" } }, required: ["url"] },
    run: async ({ url }) => {
      const path = url.replace(BASE, "").replace(/^\//, "").split("#")[0];
      const idx = await searchIndex();
      const page = idx.find(p => p.url === path) || idx.find(p => norm(p.title).includes(norm(path.replace(/[-.]/g, " "))));
      if (!page) return text(`Page not found: ${url}. Use search_ctpbok to find the right URL.`);
      return text(`# ${page.title}\nSource: ${BASE}${page.url}\n\n${page.content}`);
    } },
  { name: "get_glossary_term", description: "Look up a term in the 725-term cross-referenced glossary: definition, distinction, schools of thought, related terms, and sections that use it.",
    inputSchema: { type: "object", properties: { term: { type: "string" } }, required: ["term"] },
    run: async ({ term }) => {
      const g = await fetchJSON("assets/data/glossary.json");
      const hit = g.find(e => norm(e.term) === norm(term)) || g.find(e => (e.aliases || []).some(a => norm(a) === norm(term)))
        || g.find(e => norm(e.term).includes(norm(term)));
      if (!hit) return text(`No glossary entry for "${term}". Try search_ctpbok.`);
      return text(`# ${hit.term}\n${hit.definition}\n\nDistinction: ${hit.distinction || "—"}\nSchools: ${(hit.schools || []).map(s => s.name).join("; ")}\nRelated: ${(hit.related || []).map(r => r.term).join(", ")}\nUsed in: ${(hit.sections || []).map(s => s.title).join("; ")}\n${BASE}${hit.url}`);
    } },
  { name: "list_sections", description: "List the CTPBOK domains and components (§§1.0-8.0 and their components) with URLs.",
    inputSchema: { type: "object", properties: {} },
    run: async () => { const s = await fetchJSON("assets/data/sections.json");
      return text(s.map(x => `${x.title} — ${BASE}${x.url}`).join("\n")); } },
  { name: "list_schools", description: "List the 18 schools of thought that organize the glossary, with summaries and term counts.",
    inputSchema: { type: "object", properties: {} },
    run: async () => { const s = await fetchJSON("assets/data/schools.json");
      return text(s.map(x => `## ${x.name} (${x.term_count} terms)\n${x.summary}\nAsks: ${x.asks}\n${BASE}${x.url}`).join("\n\n")); } },
  { name: "list_traditions", description: "List the 73 intellectual traditions analyzed in Section 11, optionally filtered by field (e.g. '11.5' or 'systems').",
    inputSchema: { type: "object", properties: { field: { type: "string" } } },
    run: async ({ field }) => { const d = await fetchJSON("assets/data/traditions.json");
      const rows = d.traditions.filter(t => !field || t.field_id === field || norm(t.field).includes(norm(field)));
      return text(rows.map(t => `${t.id} ${t.name} (${t.field}) — ${BASE}${t.url}`).join("\n") || "No traditions match that field."); } },
  { name: "get_tradition", description: "Read the full Section 11 comparative analysis of a tradition by name or id (e.g. 'Pragmatism' or '11.5.6'), including its reciprocal critique of CTP.",
    inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
    run: async ({ name }) => { const d = await fetchJSON("assets/data/traditions.json");
      const t = d.traditions.find(x => x.id === name) || d.traditions.find(x => norm(x.name) === norm(name))
        || d.traditions.find(x => norm(x.name).includes(norm(name)));
      if (!t) return text(`No tradition matching "${name}". Use list_traditions.`);
      const idx = await searchIndex(); const page = idx.find(p => p.url === t.url);
      return text(page ? `# ${page.title}\nSource: ${BASE}${page.url}\n\n${page.content}` : `${t.id} ${t.name}: ${BASE}${t.url}`); } },
  { name: "list_adjudications", description: "List the 73 Section 12.4 adjudications of reciprocal criticisms (one per Section 11 tradition), optionally filtered by field (e.g. '11.5' or 'systems'). Each entry gives the adjudication id, register id, and URL.",
    inputSchema: { type: "object", properties: { field: { type: "string" } } },
    run: async ({ field }) => { const d = await fetchJSON("assets/data/traditions.json");
      const rows = d.traditions.filter(t => t.adjudication_url && (!field || t.field_id === field || norm(t.field).includes(norm(field))));
      return text(rows.map(t => `${t.adjudication_id} Adjudication: ${t.name} (${t.field}; register ${t.register_id}) — ${BASE}${t.adjudication_url}`).join("\n") || "No adjudications match that field (Section 12 may not be deployed yet)."); } },
  { name: "get_adjudication", description: "Read the full Section 12.4 adjudication of a tradition's criticism of CTP by name or id (e.g. 'Pragmatism', '11.2.3', or '12.4.2.3'): strongest criticism, classification, response and its limits, alternatives, and provisional disposition.",
    inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
    run: async ({ name }) => { const d = await fetchJSON("assets/data/traditions.json");
      const t = d.traditions.find(x => x.id === name || x.adjudication_id === name) || d.traditions.find(x => norm(x.name) === norm(name))
        || d.traditions.find(x => norm(x.name).includes(norm(name)));
      if (!t || !t.adjudication_url) return text(`No adjudication matching "${name}". Use list_adjudications.`);
      const idx = await searchIndex(); const page = idx.find(p => p.url === t.adjudication_url);
      return text(page ? `# ${page.title}\nSource: ${BASE}${page.url}\nRegister: ${t.register_id} (see ${BASE}12-11-constitutive-revision-register-and-architectural-traceability.html)\n\n${page.content}` : `${t.adjudication_id} Adjudication: ${t.name}: ${BASE}${t.adjudication_url}`); } },
];

const PROMPTS = [
  { name: "analyze_with_ctpbok", description: "Analyze a question using CTP: constitute the inquiry, locate the decisive uncertainty, select operations proportionately, and close provisionally.",
    arguments: [{ name: "question", description: "The question or problem to analyze", required: true }] },
];

function send(obj) { process.stdout.write(JSON.stringify(obj) + "\n"); }
const rl = readline.createInterface({ input: process.stdin });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let msg; try { msg = JSON.parse(line); } catch { return; }
  const { id, method, params } = msg;
  try {
    if (method === "initialize") send({ jsonrpc: "2.0", id, result: {
      protocolVersion: params?.protocolVersion || "2024-11-05",
      capabilities: { tools: {}, prompts: {} },
      serverInfo: { name: "ctpbok", version: "3.1.0" } } });
    else if (method === "notifications/initialized") { /* no reply */ }
    else if (method === "ping") send({ jsonrpc: "2.0", id, result: {} });
    else if (method === "tools/list") send({ jsonrpc: "2.0", id, result: { tools: TOOLS.map(({ run, ...t }) => t) } });
    else if (method === "tools/call") {
      const tool = TOOLS.find(t => t.name === params?.name);
      if (!tool) throw new Error(`Unknown tool: ${params?.name}`);
      send({ jsonrpc: "2.0", id, result: await tool.run(params.arguments || {}) });
    }
    else if (method === "prompts/list") send({ jsonrpc: "2.0", id, result: { prompts: PROMPTS } });
    else if (method === "prompts/get") send({ jsonrpc: "2.0", id, result: {
      description: PROMPTS[0].description,
      messages: [{ role: "user", content: { type: "text", text:
        `Analyze this question using Critical Technical Pluralism. First call ctpbok_info, then search_ctpbok for the relevant components and traditions. Constitute the inquiry (what kind of question is it, what are the key concepts and boundaries), locate the decisive uncertainty, select only the operations that could change the conclusion, separate observation from inference and value, state the narrowest warranted conclusion with its reopening condition, and cite the CTPBOK sections you used by number and URL.\n\nQuestion: ${params?.arguments?.question || ""}` } }] } });
    else if (id !== undefined) send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (e) {
    if (id !== undefined) send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true } });
  }
});
