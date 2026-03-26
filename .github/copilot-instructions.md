# datasphere-nl-cli — Copilot Instructions

## Project Purpose
This is a TypeScript/Node.js natural language interface (no AI/LLM required) that translates developer plain-English requests into SAP Datasphere CLI (`datasphere`) commands using regex-based intent mapping, executes them safely against a configured tenant, and returns structured results.

## Tech Stack
- Language: TypeScript (Node.js >= 20)
- CLI tool: `@sap/datasphere-cli` (installed globally via `npm install -g @sap/datasphere-cli`)
- Test runner: Jest + ts-jest
- Environment: `.env` file (never committed to git)

## Project Structure
- `src/index.ts` — Interactive CLI entrypoint (run with `npm run dev`)
- `src/agent.ts` — Orchestration: NL → intent → CLI → result
- `src/intent-mapper.ts` — Maps natural language to CLI command + params
- `src/cli.ts` — Safe CLI command builder and executor
- `src/auth.ts` — Authentication and session handling
- `src/policies.ts` — Confirmation and destructive command gating
- `src/config.ts` — Env var loader/validator
- `src/types.ts` — TypeScript interfaces
- `skills/` — Per-domain CLI intent mapping (one file per domain)
- `tests/` — Jest test suites
- `docs/` — Official SAP Datasphere CLI documentation (markdown)

## Environment Setup
Copy `.env.example` to `.env` and fill in your tenant details:
- `DSP_HOST` — The URL of your SAP Datasphere tenant (e.g. `https://mytenant.eu10.cloud.sap`)
- `DSP_CLIENT_ID` — OAuth Client ID (provided by your administrator)
- `DSP_CLIENT_SECRET` — OAuth Client Secret (provided by your administrator)
- `DSP_AUTHORIZATION_URL` — OAuth Authorization URL (optional, provided by admin)
- `DSP_TOKEN_URL` — OAuth Token URL (optional, provided by admin)
- `DSP_AUTHORIZATION_FLOW` — `authorization_code` (interactive, default) or `client_credentials` (technical user)
- `DSP_BROWSER` — Browser for interactive login: `chrome` (default), `edge`, `firefox`
- `DSP_DEFAULT_SPACE` — Default space ID to use when not specified
- `DSP_ENV_NAME` — Environment label (e.g., dev, prod)

## Supported Domains
Each domain has a corresponding skill file in `skills/` and documentation in `docs/`:
- Spaces: `datasphere spaces ...`
- Users & Roles: `datasphere users ...` / `datasphere roles ...`
- Connectivity: `datasphere spaces connections ...` / `datasphere configuration certificates ...`
- Data Marketplace: `datasphere marketplace ...`
- Modelling Objects: `datasphere objects ...`
- Task Chains: `datasphere tasks chains ...` / `datasphere tasks replication-flows ...`
- Authentication: `datasphere login ...`

## Commands
- `npm run dev` — Start the interactive agent
- `npm run build` — Compile TypeScript to `dist/`
- `npm test` — Run all tests
- `npm run lint` — Lint TypeScript source

## Safety Rules
- Always show the CLI command to the user before execution
- Destructive actions (delete, remove, stop) require explicit user confirmation
- Never display or log secrets from `.env`
- Validate all parameters before running any command
- Unknown/ambiguous intents return a helpful message, not an error

## Extending the Agent
- Add new intent patterns in `src/intent-mapper.ts`
- Update the corresponding `skills/<domain>.SKILL.md` with new patterns and examples
- Add tests in `tests/agent.test.ts` for every new intent
