# Skill: Manage Users and Roles

## Supported Intents
- List global roles
- List users in a global role
- Add users to a global role
- Remove users from a global role
- List scoped roles
- Read a scoped role definition
- Read scopes of a scoped role
- Read members (users) of a scoped role
- Create a scoped role
- Update a scoped role
- Add scopes to a scoped role
- Add users to a scoped role
- Remove users from a scoped role
- Remove scopes from a scoped role
- Delete a scoped role
- List all users
- Create users
- Update users
- Delete users

## CLI Command Templates

### Global Roles
```
# List all global roles
datasphere global-roles list

# List users assigned to a global role
datasphere global-roles users list
  --role <id>

# Add users to a global role
datasphere global-roles users add
  --role <id>
  --users <userID[,userID...]>

# Remove users from a global role
datasphere global-roles users remove
  --role <id>
  --users <userID[,userID...]>
```

### Scoped Roles
```
# List all scoped roles
datasphere scoped-roles list

# Read a scoped role definition
datasphere scoped-roles read
  --role <id>

# Read scopes (spaces) assigned to a scoped role
datasphere scoped-roles scopes read
  --role <id>

# Read users/members of a scoped role
datasphere scoped-roles users read
  --role <id>

# Create a scoped role
datasphere scoped-roles create
  --file-path <file>.json

# Update a scoped role
datasphere scoped-roles update
  --role <id>
  --file-path <file>.json | --input '<stringified-json>'

# Add scopes (spaces) to a scoped role
datasphere scoped-roles scopes add
  --role <id>
  --file-path <file>.json | --input '<stringified-json>'

# Add users to a scoped role
datasphere scoped-roles users add
  --role <id>
  --file-path <file>.json | --input '<stringified-json>'

# Remove users from a scoped role
datasphere scoped-roles users remove
  --role <id>
  --file-path <file>.json | --input '<stringified-json>'

# Remove scopes from a scoped role
datasphere scoped-roles scopes remove
  --role <id>
  --file-path <file>.json | --input '<stringified-json>'

# Delete a scoped role
datasphere scoped-roles delete
  --role <id>
```

### Users
```
# List all users
datasphere users list
  [--accept "application/vnd.sap.datasphere.space.users.list+json"
           |"application/vnd.sap.datasphere.space.users.details+json"]
  [--output <file>.json]

# Create users
datasphere users create
  --file-path <file>.json

# Update users
datasphere users update
  --users <ID[,ID...]>
  --file-path <file>.json | --input '<stringified-json>'

# Delete users
datasphere users delete
  --users <ID[,ID...]>
```

## Parameters
| Parameter | Required | Notes |
|-----------|----------|---------|
| --role | Yes (roles) | Scoped or global role ID |
| --users | Yes (add/remove) | Comma-separated user IDs |
| --file-path | Conditional | Path to JSON definition file |
| --input | Conditional | Inline stringified JSON |
| --accept | No | MIME type for response format |
| --output | No | Write output to file |

## Required Role
- Administrator role required for all user and role management operations

## Safety
- `scoped-roles delete` is destructive — requires confirmation
- `users delete` is destructive — requires confirmation
- `global-roles users remove` is destructive — requires confirmation

## Examples
- "List all global roles"
- "List users in role DW_Admin"
- "Add user john.doe@company.com to global role DW_Admin"
- "Remove user from global role"
- "List all scoped roles"
- "Read scoped role Sales_Modeler"
- "Create scoped role from file"
- "Add space SALES to scoped role Sales_Modeler"
- "Add user jane.doe@company.com to scoped role Sales_Modeler"
- "Remove user from scoped role"
- "Delete scoped role OLD_ROLE"
- "List all users"
- "Create users from users.json"
- "Delete user john.doe@company.com"
- Remove: `datasphere users remove --user <user> --space <space>`
- Assign role: `datasphere roles assign --user <user> --role <role> --space <space>`
- List: `datasphere users list --space <space>`

## Parameters
- user (required)
- space (required)
- role (required for assign)

## Safety
- Role changes require confirmation
- Validate user and role names

## Examples
- "Assign admin role to alice in dev space"
- "Remove bob from prod space"