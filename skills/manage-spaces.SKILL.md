# Skill: Manage Spaces

## Supported Intents
- List all spaces
- Read/get a space definition
- Create a space
- Delete a space
- List users in a space
- Read users in a space
- Add users to a space
- Update users in a space
- Remove users from a space
- List database users in a space
- Create a database user
- Reset database user password
- Update a database user
- Delete a database user
- List workload priorities and statement limits
- Update workload priorities and statement limits

## CLI Command Templates

### Spaces — CRUD
```
# List all spaces
datasphere spaces list
  [--output <file>.json]

# Read a space definition
datasphere spaces read
  --space <id>
  [--output <file>.json]

# Create or update a space (from JSON file or inline input)
datasphere spaces create
  --file-path <file>.json | --input '<stringified-json>'

# Delete a space
datasphere spaces delete
  --space <id>
```

### Space Users — CRUD
```
# List users in a space
datasphere spaces users list
  --space <id>
  [--accept "application/vnd.sap.datasphere.space.users.list+json"
           |"application/vnd.sap.datasphere.space.users.details+json"]
  [--output <file>.json]

# Read space user assignments
datasphere spaces users read
  --space <id>
  [--output <file>.json]

# Add users to a space
datasphere spaces users add
  --space <id>
  --file-path <file>.json | --input '<stringified-json>'

# Update users in a space
datasphere spaces users update
  --space <id>
  --file-path <file>.json | --input '<stringified-json>'

# Remove users from a space
datasphere spaces users remove
  --space <id>
  --file-path <file>.json | --input '<stringified-json>'
```

### Database Users (HDI)
```
# List database users in a space
datasphere dbusers list
  --space <id>
  [--output <file>.json]

# Create a database user
datasphere dbusers create
  --space <id>
  --file-path <name>.json | --input '<stringified-json>'
  [--output <file>.json]

# Reset database user password
datasphere dbusers password reset
  --space <id>
  --databaseuser <id>
  [--output <file>.json]

# Update a database user
datasphere dbusers update
  --space <id>
  --databaseuser <id>
  --file-path <name>.json | --input '<stringified-json>'
  [--output <file>.json]

# Delete a database user
datasphere dbusers delete
  --space <id>
  --databaseuser <id>
```

### Workload Priorities and Statement Limits
```
# List workload priorities
datasphere workload list
  [--output <file>.json]

# Update workload priorities
datasphere workload update
  --file-path <file>.json | --input '<stringified-json>'
```

## Parameters
| Parameter | Required | Notes |
|-----------|----------|---------|
| --space | Yes (most) | Space technical ID |
| --file-path | Conditional | Path to JSON definition file |
| --input | Conditional | Inline stringified JSON (alternative to --file-path) |
| --output | No | Path to write output JSON; omit to print to console |
| --accept | No | MIME type for response format |
| --databaseuser | Yes (dbusers) | Database user ID |

## Required Role
- Administrator role: create/read/update/delete spaces
- Space Administrator role: manage space properties, users, and HDI database users

## Safety
- `spaces delete` is destructive — requires confirmation
- `dbusers delete` is destructive — requires confirmation
- `spaces users remove` is destructive — requires confirmation

## Examples
- "List all spaces"
- "Read space SALES"
- "Create a space from sales_space.json"
- "Delete space OLD_SPACE"
- "List users in space MARKETING"
- "Add users to space SALES from users.json"
- "Remove users from space DEMO"
- "List database users in space DEV"
- "Reset password for database user DBUSER1 in space SALES"
- "Show workload priorities"
- "Update workload limits from update.json"
- List: `datasphere spaces list`
- Delete: `datasphere spaces delete --name <name>`
- Update: `datasphere spaces update --name <name> --quota <quota>`

## Parameters
- name (required for create/delete/update)
- quota (optional for create, required for update)

## Safety
- Deletion requires explicit confirmation
- Validate space name format

## Examples
- "Create a space called dev with 50GB quota"
- "Delete the test space"