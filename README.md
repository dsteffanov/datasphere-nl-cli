# datasphere-nl-cli

A natural language interface that translates plain-English requests into [SAP Datasphere CLI](https://www.npmjs.com/package/@sap/datasphere-cli) commands, executes them safely against your configured tenant, and returns structured results — all from an interactive terminal.

> **No AI or LLM required.** Intent mapping is done entirely with regex patterns — your data never leaves your machine.

---

## Features

- **Natural language → CLI**: type things like *"List all spaces"* or *"Delete view SalesView in space PROD"*
- **Multi-domain coverage**: Spaces, Users & Roles, Connectivity, Modelling Objects, Task Chains, Replication Flows, Data Marketplace, and Authentication
- **Safety-first**: destructive commands (delete, remove, stop) require explicit `yes` confirmation before execution
- **Secret masking**: OAuth client secrets are never displayed in terminal output
- **Extensible**: add new intent patterns in `src/intent-mapper.ts` and skill notes in `skills/`

---

## Prerequisites

| Requirement | Version |
| --- | --- |
| Node.js | >= 20 |
| npm | >= 9 |
| @sap/datasphere-cli | latest (global install) |

Install the SAP Datasphere CLI globally:

```bash
npm install -g @sap/datasphere-cli
```

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/dsteffanov/datasphere-nl-cli.git
cd datasphere-nl-cli

# 2. Install dependencies
npm install

# 3. Configure your environment
cp .env.example .env
# Edit .env with your tenant credentials
```

---

## Configuration

All configuration is done via environment variables. Copy `.env.example` to `.env` and fill in the values:

| Variable | Required | Description |
| --- | --- | --- |
| `DSP_HOST` | ✅ | Your SAP Datasphere tenant URL (e.g. `https://mytenant.eu10.cloud.sap`) |
| `DSP_CLIENT_ID` | ✅ | OAuth Client ID (provided by your administrator) |
| `DSP_CLIENT_SECRET` | ✅ | OAuth Client Secret (provided by your administrator) |
| `DSP_AUTHORIZATION_URL` | ☐ | OAuth Authorization URL (optional — derived from host by default) |
| `DSP_TOKEN_URL` | ☐ | OAuth Token URL (optional — derived from host by default) |
| `DSP_AUTHORIZATION_FLOW` | ☐ | `authorization_code` (browser-based, default) or `client_credentials` |
| `DSP_BROWSER` | ☐ | Browser for login: `chrome` (default), `edge`, `firefox` |
| `DSP_DEFAULT_SPACE` | ☐ | Default space ID when not specified in a request |
| `DSP_ENV_NAME` | ☐ | Environment label shown in prompts (e.g. `dev`, `prod`) |

> **Your `.env` file is git-ignored and will never be committed.**

---

## Usage

Start the interactive agent:

```bash
npm run dev
```

Then type requests in plain English:

```text
> List all spaces
> Create a space called dev
> Read space SALES
> Delete the space old-test

> List all users
> List users in space PROD
> Add users john@company.com to global-role DW_Modeler

> List connections in space SALES
> Validate connection SAP_HANA in space PROD

> List views in space DENIS
> Read view SalesView from space PROD
> Create local table Orders in space DEV
> Delete view OldReport in space DEV

> Run task chain DailyLoad in space PROD
> Get status of replication flow RepFlow1 in space DEV
> Stop replication repflow_orders in space PROD

> List all data providers
> List all data products

> Log in to tenant
> Log out
```

Type `exit` to quit.

---

## Supported Domains

| Domain | Example requests |
| --- | --- |
| **Spaces** | `List all spaces`, `Create a space called dev`, `Delete the space old-test` |
| **Space Users** | `List users in space PROD`, `Add users to space DEV from file users.json` |
| **Database Users** | `List database users in space PROD`, `Reset password for db user MYUSER in space PROD` |
| **Global Roles** | `List all global roles`, `Add users john@co.com to global-role DW_Admin` |
| **Scoped Roles** | `List all scoped roles`, `Read scoped-role MyRole` |
| **Users** | `List all users`, `Create users from file users.json`, `Delete users john@co.com` |
| **TLS Certificates** | `List certs`, `Upload cert from ./my.pem`, `Delete cert with fingerprint ABC123` |
| **Connections** | `List connections in space PROD`, `Validate connection SAP_HANA in space PROD` |
| **Modelling Objects** | `List views in space PROD`, `Read local table Orders from space DEV`, `Delete view OldReport in space DEV` |
| **Task Chains** | `Run task chain DailyLoad in space PROD`, `List task logs for MyChain in space DEV` |
| **Replication Flows** | `Run replication flow RepFlow in space PROD`, `Stop replication RepFlow in space PROD`, `Get status of replication RepFlow in space PROD` |
| **Task Consent** | `Give consent for scheduled tasks`, `Revoke consent for tasks` |
| **Data Marketplace** | `List all data providers`, `List all data products` |
| **Authentication** | `Log in to tenant`, `Log out`, `Show current host`, `Get passcode url` |

---

## Project Structure

```text
datasphere-nl-cli/
├── src/
│   ├── index.ts          # Interactive CLI entrypoint
│   ├── agent.ts          # Orchestration: NL → intent → CLI → result
│   ├── intent-mapper.ts  # Maps natural language patterns to CLI commands
│   ├── cli.ts            # Safe CLI command builder and executor
│   ├── auth.ts           # Authentication helpers
│   ├── policies.ts       # Destructive-command confirmation gating
│   ├── config.ts         # Environment variable loader/validator
│   └── types.ts          # TypeScript interfaces
├── skills/               # Domain skill notes (intent-to-CLI pattern docs)
├── docs/                 # SAP Datasphere CLI reference documentation
├── tests/                # Jest test suites
├── .env.example          # Environment variable template
├── tsconfig.json
└── package.json
```

---

## Running Tests

```bash
npm test
```

CLI execution is mocked in tests — no real SAP Datasphere connection is needed.

---

## Building

```bash
npm run build   # Compile TypeScript → dist/
```

---

## Extending the Agent

1. Add new regex patterns and intent handlers in `src/intent-mapper.ts`
2. Update the corresponding `skills/<domain>.SKILL.md` with examples
3. Add tests in `tests/agent.test.ts` for every new intent

---

## Safety Notes

- Destructive actions (`delete`, `remove`, `stop`) will prompt `yes/no` before executing
- OAuth client secrets are masked in all terminal output
- All parameters are validated against strict regex patterns before any command is built
- The `.env` file is always git-ignored

---

## License

[MIT](LICENSE)
