---
title: "Connect via MCP"
keywords: CTPBOK, MCP, Model Context Protocol
sidebar: mydoc_sidebar
permalink: connect-via-mcp.html
folder: site
---

# Connect via MCP

**Use the CTPBOK inside your AI tools.** The CTPBOK ships a [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server, so an MCP client such as Claude Desktop, Cursor, or another MCP host can search the corpus, read articles and tradition analyses, look up glossary terms, and apply the reference to your question, citing sections by number and URL.

This is one of the first things you can do with the corpus: connect once, then ask your assistant to analyze a problem with Critical Technical Pluralism instead of pasting articles into a chat.

## What the server provides

| Tool | What it does |
|---|---|
| `ctpbok_info` | Architecture, version, and citation. Start here. |
| `search_ctpbok` | Full-text search across every article, including Section 11 tradition analyses. |
| `get_page` | Read a full page by URL, for example `1-7-epistemic-warrant.html`. |
| `get_glossary_term` | Definition, distinction, schools, related terms, and sections using a term. |
| `list_sections` | Domains and components (§§1.0–8.0) with URLs. |
| `list_schools` | The 18 schools of thought organizing the glossary. |
| `list_traditions` | The 73 intellectual traditions of Section 11, filterable by field. |
| `get_tradition` | A full comparative analysis, including its reciprocal critique of CTP. |

It also provides an `analyze_with_ctpbok` prompt that walks an assistant through constituting the inquiry, locating the decisive uncertainty, selecting operations proportionately, and closing provisionally with a reopening condition.

## Connect in two minutes

You need [Node.js](https://nodejs.org) 18 or newer. The server has no dependencies and reads the published corpus, so it always serves the current edition.

Clone the repository and point your MCP client at the server:

```bash
git clone https://github.com/averyarijos/ctpbok.git
```

Claude Desktop (`claude_desktop_config.json`), Cursor (`.cursor/mcp.json`), and most other MCP hosts use the same shape:

```json
{
  "mcpServers": {
    "ctpbok": {
      "command": "node",
      "args": ["/absolute/path/to/ctpbok/mcp-server/index.mjs"]
    }
  }
}
```

Restart the client, then try: *"Use the CTPBOK to analyze whether our team should centralize approvals. Cite the sections you use."* Or: *"What does the CTPBOK say about boundary determination, and which traditions criticize it?"*

## How it works, and its limits

The web edition is a static site, so there is no hosted MCP endpoint yet; the server runs locally on your machine and fetches the corpus data (search index, glossary, schools, sections, traditions) from this site. Nothing is sent anywhere except those public file requests, and no account or API key is required. Set the `CTPBOK_BASE_URL` environment variable to point the server at a mirror or a local build. A hosted remote endpoint, which would remove the clone step, requires separate hosting beyond GitHub Pages and is a candidate for a future release; the server code is in the repository under `mcp-server/` under the same CC BY 4.0 license as the corpus.
