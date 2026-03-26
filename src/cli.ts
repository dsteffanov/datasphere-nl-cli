// cli.ts
// Safe CLI command builder and executor
import { Intent } from './types';
import { exec, spawn } from 'child_process';
import { getConfig } from './config';

export function buildCLICommand(intent: Intent): string {
  let cmd = intent.cliCommand;
  // Append --host for all non-login commands so the CLI can resolve available commands
  if (intent.action !== 'login' && !cmd.includes('--host')) {
    const config = getConfig();
    if (config.host) cmd += ` --host "${config.host}"`;
  }
  return cmd;
}

export function runCLICommand(cmd: string): Promise<string> {
  return new Promise((resolve, reject) => {
    exec(cmd, { timeout: 120000 }, (error, stdout, stderr) => {
      const output = [stdout, stderr].map(s => s?.trim()).filter(Boolean).join('\n');
      if (error) return reject(new Error(output || error.message));
      resolve(output || 'Done.');
    });
  });
}

// Runs a command interactively (inherits the parent TTY) — used for login/browser flows
export function runInteractiveCommand(cmd: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, [], { stdio: 'inherit', shell: true });
    child.on('error', (err) => reject(err));
    child.on('close', (code) => {
      if (code === 0) resolve('Logged in successfully.');
      else reject(new Error(`Command exited with code ${code}`));
    });
  });
}

export async function buildAndRunCLI(intent: Intent) {
  const cmd = buildCLICommand(intent);
  if (!cmd) return { cmd: '', output: '' };
  const output = await runCLICommand(cmd);
  return { cmd, output };
}
