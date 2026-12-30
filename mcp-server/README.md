# CTPBOK MCP server

Zero-dependency [Model Context Protocol](https://modelcontextprotocol.io)
server (stdio, Node.js ≥ 18) exposing the Critical Technical Pluralism Body
of Knowledge to MCP clients such as Claude Desktop and Cursor.

Tools: `ctpbok_info`, `search_ctpbok`, `get_page`, `get_glossary_term`,
`list_sections`, `list_schools`, `list_traditions`, `get_tradition`, plus
an `analyze_with_ctpbok` prompt. Data is fetched from the published web
edition (`CTPBOK_BASE_URL` overrides the base), so the server always serves
the current corpus.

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

See https://averyarijos.github.io/ctpbok/connect-via-mcp.html for the full
guide. CC BY 4.0, Avery Rijos.
