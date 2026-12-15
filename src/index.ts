#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadSchema, SCHEMA_PATH, SCHEMA_VERSION } from "./utils/schema-loader.js";
import { registerTools } from "./tools.js";
import { registerResources } from "./resources.js";

const index = loadSchema(SCHEMA_PATH);
console.error(
  `Loaded ${Object.keys(index.definitions).length} definitions from maDMP schema v${SCHEMA_VERSION}.`,
);

const server = new McpServer({
  name: "madmp-schema-search",
  version: "1.0.0",
});

registerTools(server, index);
registerResources(server, index);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("maDMP Schema MCP Server running on Stdio...");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
