// agent.ts
// Main orchestration: NL intent -> CLI command -> execution -> result
import { parseIntent } from './intent-mapper';
import { buildAndRunCLI, buildCLICommand, runInteractiveCommand } from './cli';
import { ensureAuth } from './auth';
import { confirmIfNeeded, validateIntent } from './policies';
import { AgentInput, AgentResult } from './types';
import { generateTablePayload } from './intent-mapper';

export async function handleAgentInput(input: AgentInput): Promise<AgentResult> {
  // 1. Parse intent
  const intent = await parseIntent(input.text);

  // Validate intent and prompt for missing fields if necessary
  await validateIntent(intent);

  // Handle table creation intent
  if (intent.action === 'create' && intent.objectType === 'local-tables') {
    const { name, space, columns } = intent.params;
    const payload = generateTablePayload(name, columns);
    intent.cliCommand = `datasphere objects local-tables create --space ${space} --input '${payload}'`;
  }

  // 2. If no command resolved, check for pre-computed guidance output before giving up
  if (!intent.cliCommand) {
    const preOutput = (intent as any).output;
    if (preOutput) return { cmd: '', output: preOutput };
    return { cmd: '', output: '' };
  }
  // 3. Confirm if destructive
  await confirmIfNeeded(intent);
  // 4. For login: run interactively so browser-based OAuth works in the terminal
  if (intent.action === 'login') {
    const cmd = buildCLICommand(intent);
    // If output was pre-computed by the intent (e.g. an error from ensureAuth), return it directly
    if ((intent as any).output) {
      return { cmd, output: (intent as any).output };
    }
    const output = await runInteractiveCommand(cmd);
    return { cmd, output };
  }
  // 5. Build and run CLI command
  const result = await buildAndRunCLI(intent);
  return result;
}
