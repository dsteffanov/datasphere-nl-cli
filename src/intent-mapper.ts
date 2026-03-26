// intent-mapper.ts
// Maps NL input to intent and CLI command using skills
import { AgentInput, Intent } from './types';
import { buildLoginCommand } from './auth';
import { getConfig } from './config';

function defaultSpace(): string {
  return getConfig().defaultSpace ?? '';
}

// Helper: resolve space from match group or default
function resolveSpace(m: RegExpMatchArray, idx: number): string {
  return (m[idx] ?? '').trim() || defaultSpace();
}

// Helper: Generate JSON payload for table creation
function generateTablePayload(name: string, columns: Array<{ name: string; type: string }>, options?: Record<string, any>): string {
  const payload = {
    name,
    columns: columns.map((col) => ({
      name: col.name,
      type: col.type,
    })),
    ...options,
  };
  return JSON.stringify(payload, null, 2);
}

export { generateTablePayload };

// ─── MODELLING OBJECT TYPE HELPERS ────────────────────────────────────────

const OBJ_TYPE_MAP: Record<string, string> = {
  'view': 'views', 'views': 'views', 'graphical view': 'views', 'sql view': 'views',
  'table': 'local-tables', 'tables': 'local-tables',
  'local table': 'local-tables', 'local tables': 'local-tables',
  'local-table': 'local-tables', 'local-tables': 'local-tables',
  'remote table': 'remote-tables', 'remote tables': 'remote-tables',
  'remote-table': 'remote-tables', 'remote-tables': 'remote-tables',
  'data flow': 'data-flows', 'data flows': 'data-flows',
  'dataflow': 'data-flows', 'dataflows': 'data-flows',
  'data-flow': 'data-flows', 'data-flows': 'data-flows',
  'replication flow': 'replication-flows', 'replication flows': 'replication-flows',
  'replication-flow': 'replication-flows', 'replication-flows': 'replication-flows',
  'transformation flow': 'transformation-flows', 'transformation flows': 'transformation-flows',
  'transformation-flow': 'transformation-flows', 'transformation-flows': 'transformation-flows',
  'task chain': 'task-chains', 'task chains': 'task-chains',
  'task-chain': 'task-chains', 'task-chains': 'task-chains',
  'taskchain': 'task-chains', 'taskchains': 'task-chains',
  'analytic model': 'analytic-models', 'analytic models': 'analytic-models',
  'analytic-model': 'analytic-models', 'analytic-models': 'analytic-models',
  'analytical model': 'analytic-models', 'analytical models': 'analytic-models',
  'business entity': 'business-entities', 'business entities': 'business-entities',
  'business-entity': 'business-entities', 'business-entities': 'business-entities',
  'fact model': 'fact-models', 'fact models': 'fact-models',
  'fact-model': 'fact-models', 'fact-models': 'fact-models',
  'consumption model': 'consumption-models', 'consumption models': 'consumption-models',
  'consumption-model': 'consumption-models', 'consumption-models': 'consumption-models',
  'data access control': 'data-access-controls', 'data access controls': 'data-access-controls',
  'data-access-control': 'data-access-controls', 'data-access-controls': 'data-access-controls',
  'intelligent lookup': 'intelligent-lookups', 'intelligent lookups': 'intelligent-lookups',
  'intelligent-lookup': 'intelligent-lookups', 'intelligent-lookups': 'intelligent-lookups',
  'er model': 'er-models', 'er models': 'er-models',
  'er-model': 'er-models', 'er-models': 'er-models',
  'entity relationship model': 'er-models', 'entity relationship models': 'er-models',
};

function resolveObjType(raw: string): string {
  const key = raw.trim().toLowerCase();
  return OBJ_TYPE_MAP[key] ?? key;
}

const OBJ_TYPES_PATTERN = 'views?|(?:local[\\s-])?tables?|remote[\\s-]tables?|data[\\s-]flows?|replication[\\s-]flows?|transformation[\\s-]flows?|task[\\s-]chains?|analytic(?:al)?[\\s-]models?|business[\\s-]entit(?:y|ies)|fact[\\s-]models?|consumption[\\s-]models?|data[\\s-]access[\\s-]controls?|intelligent[\\s-]lookups?|er[\\s-]models?';

// ──────────────────────────────────────────────────────────────────────────

const patterns = [
  // ─── LOGIN / LOGOUT / HOST ───────────────────────────────────────────────
  {
    regex: /log(?:\s*in| into)? (?:to )?(?:the )?(?:[\w-]+ )?tenant/i,
    intent: async () => {
      const { ensureAuth, buildLoginCommand: blc } = require('./auth');
      let output = '';
      try { output = await ensureAuth(); } catch (err: any) { output = `Login failed: ${err?.message ?? err}`; }
      return { domain: 'log-in', action: 'login', params: {}, cliCommand: blc(), requiresConfirmation: false, output };
    }
  },
  {
    regex: /log(?:\s*out|off)/i,
    intent: () => ({ domain: 'log-in', action: 'logout', params: {}, cliCommand: 'datasphere logout', requiresConfirmation: false })
  },
  {
    regex: /(?:show|get|display) (?:the )?(?:current )?host/i,
    intent: () => ({ domain: 'log-in', action: 'host-show', params: {}, cliCommand: 'datasphere config host show', requiresConfirmation: false })
  },
  {
    regex: /set host (?:to )?(\S+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'log-in', action: 'host-set', params: { url: m[1] }, cliCommand: `datasphere config host set ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /clean (?:stored )?host/i,
    intent: () => ({ domain: 'log-in', action: 'host-clean', params: {}, cliCommand: 'datasphere config host clean', requiresConfirmation: false })
  },
  {
    regex: /show (?:stored )?(?:secrets?|tokens?)/i,
    intent: () => ({ domain: 'log-in', action: 'secrets-show', params: {}, cliCommand: 'datasphere config secrets show', requiresConfirmation: false })
  },
  {
    regex: /(?:init(?:ialise|ialize)?) (?:the )?(?:cli )?cache/i,
    intent: () => ({ domain: 'log-in', action: 'cache-init', params: {}, cliCommand: `datasphere config cache init --host "${getConfig().host}"`, requiresConfirmation: false })
  },
  {
    regex: /(?:get|show|print) passcode url/i,
    intent: () => ({ domain: 'log-in', action: 'passcode-url', params: {}, cliCommand: `datasphere passcode-url --host "${getConfig().host}"`, requiresConfirmation: false })
  },

  // ─── SPACES ──────────────────────────────────────────────────────────────
  {
    regex: /list (?:all )?spaces/i,
    intent: () => ({ domain: 'spaces', action: 'list', params: {}, cliCommand: 'datasphere spaces list', requiresConfirmation: false })
  },
  {
    regex: /(?:read|get|show|describe) space ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'read', params: { space: m[1] }, cliCommand: `datasphere spaces read --space ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /create (?:a )?space (?:from|using) (?:file )?([\S]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'create', params: { file: m[1] }, cliCommand: `datasphere spaces create --file-path ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /create (?:a )?space called ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'create', params: { name: m[1] }, cliCommand: `datasphere spaces create --name ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /delete (?:the )?space ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'delete', params: { space: m[1] }, cliCommand: `datasphere spaces delete --space ${m[1]}`, requiresConfirmation: true })
  },

  // ─── SPACE USERS ─────────────────────────────────────────────────────────
  {
    regex: /list (?:all )?users (?:in|of) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'users-list', params: { space: m[1] }, cliCommand: `datasphere spaces users list --space ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /(?:read|get) users (?:in|of|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'users-read', params: { space: m[1] }, cliCommand: `datasphere spaces users read --space ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /add users? (?:to )?(?:space )?([\w-]+) (?:from|using) (?:file )?([\S]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'users-add', params: { space: m[1], file: m[2] }, cliCommand: `datasphere spaces users add --space ${m[1]} --file-path ${m[2]}`, requiresConfirmation: false })
  },
  {
    regex: /remove users? from (?:space )?([\w-]+) (?:using|from) (?:file )?([\S]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'users-remove', params: { space: m[1], file: m[2] }, cliCommand: `datasphere spaces users remove --space ${m[1]} --file-path ${m[2]}`, requiresConfirmation: true })
  },

  // ─── DATABASE USERS ──────────────────────────────────────────────────────
  {
    regex: /list (?:database|db) users? (?:in|of) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'dbusers-list', params: { space: m[1] }, cliCommand: `datasphere dbusers list --space ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /reset (?:password for )?(?:database|db) user ([\w-]+) (?:in|of) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'dbusers-password-reset', params: { dbuser: m[1], space: m[2] }, cliCommand: `datasphere dbusers password reset --space ${m[2]} --databaseuser ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /delete (?:database|db) user ([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'dbusers-delete', params: { dbuser: m[1], space: m[2] }, cliCommand: `datasphere dbusers delete --space ${m[2]} --databaseuser ${m[1]}`, requiresConfirmation: true })
  },

  // ─── WORKLOAD ─────────────────────────────────────────────────────────────
  {
    regex: /(?:list|show|get) (?:workload|priorities|statement limits)/i,
    intent: () => ({ domain: 'spaces', action: 'workload-list', params: {}, cliCommand: 'datasphere workload list', requiresConfirmation: false })
  },
  {
    regex: /update (?:workload|priorities|statement limits) (?:from|using) (?:file )?([\S]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'spaces', action: 'workload-update', params: { file: m[1] }, cliCommand: `datasphere workload update --file-path ${m[1]}`, requiresConfirmation: false })
  },

  // ─── GLOBAL ROLES ─────────────────────────────────────────────────────────
  {
    regex: /list (?:all )?global[ -]?roles/i,
    intent: () => ({ domain: 'users-and-roles', action: 'global-roles-list', params: {}, cliCommand: 'datasphere global-roles list', requiresConfirmation: false })
  },
  {
    regex: /list users (?:in|of) (?:global[ -]?role )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'global-roles-users-list', params: { role: m[1] }, cliCommand: `datasphere global-roles users list --role ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /add users? ([\w@.,]+) to global[ -]?role ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'global-roles-users-add', params: { users: m[1], role: m[2] }, cliCommand: `datasphere global-roles users add --role ${m[2]} --users ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /remove users? ([\w@.,]+) from global[ -]?role ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'global-roles-users-remove', params: { users: m[1], role: m[2] }, cliCommand: `datasphere global-roles users remove --role ${m[2]} --users ${m[1]}`, requiresConfirmation: true })
  },

  // ─── SCOPED ROLES ─────────────────────────────────────────────────────────
  {
    regex: /list (?:all )?scoped[ -]?roles/i,
    intent: () => ({ domain: 'users-and-roles', action: 'scoped-roles-list', params: {}, cliCommand: 'datasphere scoped-roles list', requiresConfirmation: false })
  },
  {
    regex: /(?:read|get|show) scoped[ -]?role ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'scoped-roles-read', params: { role: m[1] }, cliCommand: `datasphere scoped-roles read --role ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /delete (?:scoped[ -]?role )?([\w-]+) role/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'scoped-roles-delete', params: { role: m[1] }, cliCommand: `datasphere scoped-roles delete --role ${m[1]}`, requiresConfirmation: true })
  },
  {
    regex: /add users? ([\w@.,]+) to scoped[ -]?role ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'scoped-roles-users-add', params: { users: m[1], role: m[2] }, cliCommand: `datasphere scoped-roles users add --role ${m[2]} --input '{"users":["${m[1].split(',').join('","')}"]}'`, requiresConfirmation: false })
  },
  {
    regex: /remove users? ([\w@.,]+) from scoped[ -]?role ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'scoped-roles-users-remove', params: { users: m[1], role: m[2] }, cliCommand: `datasphere scoped-roles users remove --role ${m[2]} --input '{"users":["${m[1].split(',').join('","')}"]}'`, requiresConfirmation: true })
  },

  // ─── USERS ────────────────────────────────────────────────────────────────
  {
    regex: /list (?:all )?users/i,
    intent: () => ({ domain: 'users-and-roles', action: 'users-list', params: {}, cliCommand: 'datasphere users list', requiresConfirmation: false })
  },
  {
    regex: /create users? (?:from|using) (?:file )?([\S]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'users-create', params: { file: m[1] }, cliCommand: `datasphere users create --file-path ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /delete users? ([\w@.,]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'users-and-roles', action: 'users-delete', params: { users: m[1] }, cliCommand: `datasphere users delete --users ${m[1]}`, requiresConfirmation: true })
  },

  // ─── TLS CERTIFICATES ─────────────────────────────────────────────────────
  {
    regex: /list (?:tls |ssl )?cert(?:ificate)?s?/i,
    intent: () => ({ domain: 'connectivity', action: 'cert-list', params: {}, cliCommand: 'datasphere configuration certificates list', requiresConfirmation: false })
  },
  {
    regex: /upload (?:tls |ssl )?cert(?:ificate)? (?:from )?([\S]+)(?: (?:with )?description (.+))?/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'connectivity', action: 'cert-upload', params: { file: m[1], desc: m[2] }, cliCommand: `datasphere configuration certificates upload --file-path ${m[1]}${m[2] ? ` --description "${m[2]}"` : ''}`, requiresConfirmation: false })
  },
  {
    regex: /delete (?:tls |ssl )?cert(?:ificate)? (?:with )?(?:fingerprint )?([\S]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'connectivity', action: 'cert-delete', params: { fingerprint: m[1] }, cliCommand: `datasphere configuration certificates delete --fingerprint ${m[1]}`, requiresConfirmation: true })
  },

  // ─── CONNECTIONS ──────────────────────────────────────────────────────────
  {
    regex: /list (?:all )?connections? (?:in|of) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'connectivity', action: 'connections-list', params: { space: m[1] }, cliCommand: `datasphere spaces connections list --space ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /(?:read|get|show) connection ([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'connectivity', action: 'connections-read', params: { name: m[1], space: m[2] }, cliCommand: `datasphere spaces connections read --space ${m[2]} --name ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /validate connection ([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'connectivity', action: 'connections-validate', params: { name: m[1], space: m[2] }, cliCommand: `datasphere spaces connections validate --space ${m[2]} --name ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /delete connection ([\w-]+) (?:from|in) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'connectivity', action: 'connections-delete', params: { name: m[1], space: m[2] }, cliCommand: `datasphere spaces connections delete --space ${m[2]} --name ${m[1]}`, requiresConfirmation: true })
  },

  // ─── TASK CHAINS ──────────────────────────────────────────────────────────
  {
    regex: /run (?:task chain|chain) ([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'task-chains', action: 'chain-run', params: { chain: m[1], space: m[2] }, cliCommand: `datasphere tasks chains run --space ${m[2]} --object ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /run (?:the )?([\w-]+) task chain/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'tasks', action: 'run', params: { name: m[1] }, cliCommand: `datasphere tasks run --name ${m[1]}`, requiresConfirmation: false })
  },

  // ─── REPLICATION FLOWS ────────────────────────────────────────────────────
  {
    regex: /run (?:replication flow|replication) ([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'task-chains', action: 'repflow-run', params: { flow: m[1], space: m[2] }, cliCommand: `datasphere tasks replication-flows run --space ${m[2]} --technical-name ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /stop (?:replication flow|replication) ([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'task-chains', action: 'repflow-stop', params: { flow: m[1], space: m[2] }, cliCommand: `datasphere tasks replication-flows stop --space ${m[2]} --technical-name ${m[1]}`, requiresConfirmation: true })
  },
  {
    regex: /(?:get |show )?status (?:of )?(?:replication flow|replication) ([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'task-chains', action: 'repflow-status', params: { flow: m[1], space: m[2] }, cliCommand: `datasphere tasks replication-flows status --space ${m[2]} --technical-name ${m[1]}`, requiresConfirmation: false })
  },

  // ─── TASK LOGS ────────────────────────────────────────────────────────────
  {
    regex: /list (?:task )?logs? (?:for )?([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'task-chains', action: 'logs-list', params: { object: m[1], space: m[2] }, cliCommand: `datasphere tasks logs list --space ${m[2]} --object ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /get log (?:for |id )?([\w-]+) (?:in|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'task-chains', action: 'logs-get', params: { logId: m[1], space: m[2] }, cliCommand: `datasphere tasks logs get --space ${m[2]} --log-id ${m[1]}`, requiresConfirmation: false })
  },

  // ─── TASK CONSENT ─────────────────────────────────────────────────────────
  {
    regex: /give consent (?:for )?(?:scheduled )?tasks?/i,
    intent: () => ({ domain: 'task-chains', action: 'consent-give', params: {}, cliCommand: 'datasphere tasks consent give', requiresConfirmation: false })
  },
  {
    regex: /revoke consent (?:for )?(?:scheduled )?tasks?/i,
    intent: () => ({ domain: 'task-chains', action: 'consent-revoke', params: {}, cliCommand: 'datasphere tasks consent revoke', requiresConfirmation: true })
  },
  {
    regex: /(?:get|show) (?:task )?consent (?:status)?/i,
    intent: () => ({ domain: 'task-chains', action: 'consent-get', params: {}, cliCommand: 'datasphere tasks consent get', requiresConfirmation: false })
  },
  // ─── MODELLING OBJECTS ────────────────────────────────────────────────────
  {
    // list views in space DENIS
    // list all local tables in space SALES
    regex: new RegExp(`list\\s+(?:all\\s+)?(${OBJ_TYPES_PATTERN})\\s+(?:in|of|from)\\s+(?:space\\s+)?([\\w-]+)`, 'i'),
    intent: (m: RegExpMatchArray) => {
      const objType = resolveObjType(m[1]);
      const space = m[2];
      return { domain: 'modelling', action: 'objects-list', params: { type: objType, space }, cliCommand: `datasphere objects ${objType} list --space ${space}`, requiresConfirmation: false };
    }
  },
  {
    // list objects in space DENIS (no type → list all types via views as default, or inform user)
    regex: /list (?:all )?objects? (?:in|of|from) (?:space )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => {
      const space = m[1];
      return { domain: 'modelling', action: 'objects-list-all', params: { space }, cliCommand: `datasphere objects views list --space ${space}`, requiresConfirmation: false };
    }
  },
  {
    // read view SalesView in space DENIS
    // get local table MyTable from space SALES
    // show replication flow RepFlow in space DEV
    regex: new RegExp(`(?:read|get|show|describe)\\s+(?:(${OBJ_TYPES_PATTERN})\\s+)?((?![\\s]+(?:in|from|of)\\b)[\\w-]+)\\s+(?:in|from|of)\\s+(?:space\\s+)?([\\w-]+)`, 'i'),
    intent: (m: RegExpMatchArray) => {
      const rawType = m[1] ?? '';
      const objType = rawType ? resolveObjType(rawType) : 'local-tables';
      const name = m[2];
      const space = m[3];
      return { domain: 'modelling', action: 'objects-read', params: { type: objType, name, space }, cliCommand: `datasphere objects ${objType} read --space ${space} --technical-name ${name}`, requiresConfirmation: false };
    }
  },
  {
    // create view MyView in space DENIS from file myview.json
    // create local table T1 in space SALES from file t1.json
    // create a table XDST in space DENIS  (generates minimal template)
    regex: new RegExp(`create\\s+(?:an?\\s+)?(?:(${OBJ_TYPES_PATTERN})\\s+)?([\\w-]+)\\s+in\\s+(?:space\\s+)?([\\w-]+)(?:\\s+(?:from|using)\\s+(?:file\\s+)?([\\S]+))?`, 'i'),
    intent: (m: RegExpMatchArray) => {
      const rawType = m[1] ?? '';
      const objType = rawType ? resolveObjType(rawType) : 'local-tables';
      const name = m[2];
      const space = m[3];
      const file = m[4] ?? '';
      // Minimal inline templates by object type
      const templates: Record<string, object> = {
        'local-tables': { [name]: { kind: 'entity', '@EndUserText.label': name, elements: { ID: { key: true, type: 'cds.Integer' } } } },
        'views': { [name]: { kind: 'view', '@EndUserText.label': name, query: { SELECT: { from: { ref: ['PLACEHOLDER_TABLE'] }, columns: [{ ref: ['*'] }] } } } },
      };
      let cmd: string;
      if (file) {
        cmd = `datasphere objects ${objType} create --space ${space} --technical-name ${name} --file-path ${file}`;
      } else if (templates[objType]) {
        const json = JSON.stringify(templates[objType]).replace(/'/g, `'\''`);
        cmd = `datasphere objects ${objType} create --space ${space} --technical-name ${name} --input '${json}'`;
      } else {
        cmd = `datasphere objects ${objType} create --space ${space} --technical-name ${name} --input '{"${name}":{}}'`;
      }
      return { domain: 'modelling', action: 'objects-create', params: { type: objType, name, space, file }, cliCommand: cmd, requiresConfirmation: false };
    }
  },
  {
    // update view SalesView in space DENIS from file myview.json
    regex: new RegExp(`update\\s+(?:an?\\s+)?(?:(${OBJ_TYPES_PATTERN})\\s+)?([\\w-]+)\\s+in\\s+(?:space\\s+)?([\\w-]+)(?:\\s+(?:from|using)\\s+(?:file\\s+)?([\\S]+))?`, 'i'),
    intent: (m: RegExpMatchArray) => {
      const rawType = m[1] ?? '';
      const objType = rawType ? resolveObjType(rawType) : 'local-tables';
      const name = m[2];
      const space = m[3];
      const file = m[4] ?? '';
      if (!file) {
        return { domain: 'modelling', action: 'objects-update', params: { type: objType, name, space }, cliCommand: '', requiresConfirmation: false, output: `To update ${objType} '${name}', provide a JSON file:\n  update ${objType} ${name} in space ${space} from file <your-file>.json` };
      }
      return { domain: 'modelling', action: 'objects-update', params: { type: objType, name, space, file }, cliCommand: `datasphere objects ${objType} update --space ${space} --technical-name ${name} --file-path ${file}`, requiresConfirmation: false };
    }
  },
  {
    // delete view SalesView in space DENIS
    // delete local table OldTable from space SALES
    regex: new RegExp(`delete\\s+(?:(${OBJ_TYPES_PATTERN})\\s+)?([\\w-]+)\\s+(?:in|from)\\s+(?:space\\s+)?([\\w-]+)`, 'i'),
    intent: (m: RegExpMatchArray) => {
      const rawType = m[1] ?? '';
      const objType = rawType ? resolveObjType(rawType) : 'local-tables';
      const name = m[2];
      const space = m[3];
      return { domain: 'modelling', action: 'objects-delete', params: { type: objType, name, space }, cliCommand: `datasphere objects ${objType} delete --space ${space} --technical-name ${name}`, requiresConfirmation: true };
    }
  },

  // ─── DATA MARKETPLACE ─────────────────────────────────────────────────────
  {
    regex: /list (?:all )?(?:data )?providers?/i,
    intent: () => ({ domain: 'marketplace', action: 'providers-list', params: {}, cliCommand: 'datasphere marketplace providers list', requiresConfirmation: false })
  },
  {
    regex: /(?:read|get|show) (?:data )?provider ([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'marketplace', action: 'providers-read', params: { id: m[1] }, cliCommand: `datasphere marketplace providers read --provider-identifier ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /list (?:all )?(?:data )?products?/i,
    intent: () => ({ domain: 'marketplace', action: 'products-list', params: {}, cliCommand: 'datasphere marketplace products list', requiresConfirmation: false })
  },
  {
    regex: /list (?:data )?products? (?:for|by|of) (?:provider )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'marketplace', action: 'products-by-provider', params: { provider: m[1] }, cliCommand: `datasphere marketplace products-by-provider list --provider-identifier ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /list (?:marketplace )?licen[sc]es? (?:for|by|of) (?:provider )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'marketplace', action: 'licenses-by-provider', params: { provider: m[1] }, cliCommand: `datasphere marketplace licenses-by-provider list --provider-identifier ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /list (?:marketplace )?contexts? (?:for|by|of) (?:provider )?([\w-]+)/i,
    intent: (m: RegExpMatchArray) => ({ domain: 'marketplace', action: 'contexts-by-provider', params: { provider: m[1] }, cliCommand: `datasphere marketplace contexts-by-provider list --provider-identifier ${m[1]}`, requiresConfirmation: false })
  },
  {
    regex: /create (?:a )?local table ([\w-]+) in space ([\w-]+)(?: with columns (.+))?/i,
    intent: (m: RegExpMatchArray) => {
      const columns = m[3]
        ? m[3].split(/,\s*/).map((col) => {
            const [name, type] = col.split(/\s+/);
            return { name, type };
          })
        : [];
      return {
        domain: 'objects',
        action: 'create',
        objectType: 'local-tables',
        params: { name: m[1], space: m[2], columns },
        cliCommand: '',
        requiresConfirmation: false,
      };
    },
  },
];

export async function parseIntent(text: string): Promise<Intent> {
  for (const pattern of patterns) {
    const match = text.match(pattern.regex);
    if (match) {
      const result = (await Promise.resolve(pattern.intent(match))) as Intent;

      // Populate objectType if available
      if (result.params && result.params.objectType) {
        result.objectType = resolveObjType(result.params.objectType);
      }

      return result;
    }
  }
  // Fallback: not understood
  return {
    domain: 'unknown',
    action: 'unknown',
    params: {},
    cliCommand: '',
    requiresConfirmation: false,
  };
}
