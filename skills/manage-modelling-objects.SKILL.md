# Skill: Manage Modelling Objects

## Supported Intents
- List objects of a type in a space
- Read an object definition
- Create an object
- Update an object
- Delete an object

## CLI Command Templates

### List Objects
```
datasphere objects <object-type> list
  --space <id>
  [--technical-names <name>[,...]]   # Filter by technical name(s)
  [--output <file>.json]
  [--select "<property>[,<property>...]"]
  [--filter "<property> <op> <value> [and|or ...]"]
  [--top <n>]    # Max 200, default 25
  [--skip <n>]
```

### Read an Object
```
datasphere objects <object-type> read
  --space <id>
  --technical-name <name>
  [--output <file>.json]
  [--accept "application/vnd.sap.datasphere.object.content+json"
           |"application/vnd.sap.datasphere.object.content.design-time+json"
           |"application/vnd.sap.datasphere.object.content.run-time+json"]
```

### Create an Object
```
datasphere objects <object-type> create
  --space <id>
  --technical-name <name>
  --file-path <file>.json | --input '<stringified-json>'
  [--custom-validation-options <option>[,<option>]]
  [--save-anyway]     # Save even with validation warnings
  [--no-deploy]       # Save without deploying
```

### Update an Object
```
datasphere objects <object-type> update
  --space <id>
  --technical-name <name>
  --file-path <file>.json | --input '<stringified-json>'
  [--custom-validation-options <option>[,<option>]]
  [--save-anyway]
  [--no-deploy]
```

### Delete an Object
```
datasphere objects <object-type> delete
  --space <id>
  --technical-name <name>
```

## Available Object Types
| Object Type | CLI Type ID | Notes |
|------------|-------------|-------|
| Remote Tables | `remote-tables` | Imported from sources |
| Local Tables | `local-tables` | Created locally |
| Views | `views` | Graphical or SQL views |
| Intelligent Lookups | `intelligent-lookups` | |
| Entity-Relationship Models | `er-models` | |
| Types | `types` | Auto-imported with remote tables |
| Contexts | `contexts` | Auto-imported with remote tables |
| Data Flows | `data-flows` | |
| Replication Flows | `replication-flows` | |
| Transformation Flows | `transformation-flows` | |
| Task Chains | `task-chains` | |
| Analytic Models | `analytic-models` | |
| Business Entities | `business-entities` | |
| Fact Models | `fact-models` | |
| Consumption Models | `consumption-models` | |
| Data Access Controls | `data-access-controls` | |

## Filter Properties and OData Operators
| Operator | Meaning |
|----------|---------|
| `eq` | Equal to |
| `ne` | Not equal to |
| `gt` | Greater than |
| `lt` | Less than |
| `ge` | Greater than or equal to |
| `le` | Less than or equal to |

| Property | Filter Values/Format |
|----------|----------------------|
| `technicalName` | Object technical name |
| `businessName` | Object business name |
| `type` | `LocalTable`, `RemoteTable`, `View`, `IntelligentLookup`, `ReplicationFlow`, `TransformationFlow`, `DataFlow`, `TaskChain`, `ERModel`, `AnalyticModel`, `DataAccessControl`, `BusinessEntity`, `FactModel`, `ConsumptionModel`, `Folder` |
| `semanticUsage` | `Fact`, `RelationalDataset`, `Dimension`, `Hierarchy`, `HierarchyWithDirectory`, `Text`, `AnalyticalDataset` |
| `status` | `NotDeployed`, `Deployed`, `ChangesToDeploy`, `DesignTimeError`, `PendingDeployment` |
| `createdOn`, `changedOn`, `deployedOn` | Date: `YYYY-MM-DD` |
| `createdBy`, `changedBy` | Username |

## Select Properties
`technicalName`, `businessName`, `type`, `semanticUsage`, `status`, `createdOn`, `changedOn`, `deployedOn`, `createdBy`, `changedBy`, `defaultFileName`

## Accept Formats for Read
| Format | Description |
|--------|-------------|
| `...object.content+json` | Most complete definition (default) |
| `...object.content.design-time+json` | Design-time version (required for delta capture tables) |
| `...object.content.run-time+json` | Runtime version only |

## Required Role
- DW Modeler scoped role (Space Files CRUD, Data Warehouse Data Builder CRUD)
- Technical User OAuth client supported

## Safety
- `objects delete` is destructive — requires confirmation
- Cannot manage connections, folders, or packages via objects commands
- Cannot assign objects to folders or packages via create/update

## Examples
- "List views in space SALES"
- "List all tables in space DEMO"
- "List local tables in space DENIS"
- "List remote tables in space SALES"
- "List data flows in space DEV"
- "List replication flows in space SALES"
- "List transformation flows in space DEMO"
- "List task chains in space SALES"
- "List analytic models in space MARKETING"
- "List business entities in space SALES"
- "List objects in space DENIS"
- "Read view SalesView in space SALES"
- "Read local table MyTable in space DEMO"
- "Read replication flow RepFlow in space DEV"
- "Read analytic model SalesModel in space MARKETING"
- "Create local table T1 in space DEMO from file t1.json"
- "Create view SalesView in space SALES from file view.json"
- "Update view SalesView in space SALES from file updated.json"
- "Delete view OldView in space DEMO"
- "Delete local table OldTable from space SALES"
- "Delete task chain LoadChain in space DEV"
- List: `datasphere modelling list --type <type>`
- Delete: `datasphere modelling delete --type <type> --name <name>`
- Update: `datasphere modelling update --type <type> --name <name> --definition <definition>`

## Parameters
- type (table/view, required)
- name (required)
- definition (optional)

## Safety
- Deletion requires confirmation
- Validate object type and name

## Agent Usage Examples (natural language)
- "List all views in space SALES"
- "List all local tables in space DEMO"
- "List all task chains in space DENIS"
- "List all replication flows in space SALES"
- "Read view SalesView in space SALES"
- "Read local table MyTable in space DEMO"
- "Show replication flow RepFlow in space DEV"
- "Create a table XDST in space DENIS"                  → generates minimal template
- "Create a view SalesView in space SALES"              → generates minimal template
- "Create a local table XDST in space DENIS from file table.json"
- "Create a view SalesView in space SALES from file view.json"
- "Update table XDST in space DENIS from file table.json"
- "Delete table OldTable in space DEMO"
- "Delete view SalesView in space SALES"

## Notes on Create
- No file: the agent generates a minimal inline JSON for `local-tables` and `views`.
- For all other types, use: `create <type> <name> in space <space> from file <file>.json`
- Add `--no-deploy` or `--save-anyway` manually in the CLI if needed.