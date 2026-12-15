# maDMP Schema MCP Server

[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)
[![License: Unilicense](https://img.shields.io/badge/Unilicense-blue.svg)](https://opensource.org/licenses/Apache-2.0)

An MCP server for searching and referencing entities defined in `$defs` of the maDMP (machine-actionable Data Management Plans) schema (version 1.3).

## Features

### MCP Tools

| Tool Name            | Description                                                                                    |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| `list_definitions`   | Returns a list of all definition names and descriptions in the schema                          |
| `search_definitions` | Searches definitions by keyword (case-insensitive partial match on names and descriptions)     |
| `get_definition`     | Retrieves the complete JSON Schema structure for a given definition name (with `$ref` resolution option) |

### MCP Resources

| URI Template                 | Description                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------- |
| `schema://madmp/defs/{name}` | Returns the JSON Schema for a specified definition with `$ref` resolved. Supports listing and name completion |

## Tech Stack

- **Language**: TypeScript (ES2022, ESM)
- **MCP SDK**: `@modelcontextprotocol/sdk`
- **Validation**: Zod v4
- **Testing**: Vitest
- **Linter/Formatter**: ESLint + Prettier

## Setup

Requires Node.js 24 (see `.nvmrc`).

```bash
git clone <repository-url>
cd dmp-cs-madmp-schema-mcp
npm install
```

## Scripts

```bash
npm run build          # TypeScript compilation
npm run dev            # Development run with tsx
npm start              # Run compiled JS

npm test               # Run tests
npm run test:watch     # Run tests in watch mode
npm run test:coverage  # Run tests with coverage

npm run lint           # ESLint check
npm run lint:fix       # ESLint auto-fix
npm run typecheck      # Type checking
npm run format         # Prettier format
npm run format:check   # Prettier format check
```

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on every pull request and on pushes to `main`:

- `check`: lint, typecheck, format check, tests with coverage (80% threshold), build. Uses the latest Node.js 24.x release.
- `audit`: `npm audit` that fails on high or critical vulnerabilities in production dependencies; dev dependencies are reported only.

Dependabot (`.github/dependabot.yml`) opens weekly update PRs for npm packages and GitHub Actions.

## Project Structure

```
src/
├── index.ts                    # Entry point (server startup)
├── tools.ts                    # MCP tool registration
├── tools.test.ts               # Tool tests
├── resources.ts                # MCP resource registration
├── resources.test.ts           # Resource tests
└── utils/
    ├── schema-loader.ts        # Schema path/version, loading, index building, $ref resolution
    └── schema-loader.test.ts   # Schema loader tests
schema/
└── 1.3/
    └── maDMP-schema-1.3.json   # maDMP schema file
```

## MCP Client Configuration Example

```json
{
  "mcpServers": {
    "madmp-schema": {
      "command": "node",
      "args": ["dist/index.js"]
    }
  }
}
```

## Schema Information

This project references `schema/1.3/maDMP-schema-1.3.json` and targets each entity defined in the `$defs` section (Affiliation, Contact, Cost, Dataset, Project, etc.) for search.

The schema version is defined by `SCHEMA_VERSION` in `src/utils/schema-loader.ts`. Main changes from v1.2 (see the [upstream changelog](https://github.com/RDA-DMP-Common/RDA-DMP-Common-Standard/tree/master/examples/JSON/JSON-schema/1.3)):

- `Funding.funder_id`: ROR is recommended instead of the Crossref Funder Registry
- `Distribution.data_access`: `restricted` added; `shared` deprecated
- `Host.url`: now optional; `host_id` suggests `re3data`, `doi`, `url`
- `Host.pid_system`: suggested values instead of a fixed enum

## License

See [LICENSE](./LICENSE).
