// auth.ts
// Builds and invokes the datasphere login command from env config

import { getConfig } from './config';
import { runCLICommand } from './cli';

export function buildLoginCommand(): string {
  const config = getConfig();
  let cmd = 'datasphere login';
  if (config.host) cmd += ` --host "${config.host}"`;
  if (config.clientId) cmd += ` --client-id "${config.clientId}"`;
  if (config.clientSecret) cmd += ` --client-secret "${config.clientSecret}"`;
  if (config.authorizationUrl) cmd += ` --authorization-url "${config.authorizationUrl}"`;
  if (config.tokenUrl) cmd += ` --token-url "${config.tokenUrl}"`;
  if (config.authorizationFlow) cmd += ` --authorization-flow "${config.authorizationFlow}"`;
  if (config.browser) cmd += ` --browser "${config.browser}"`;
  return cmd;
}

export async function ensureAuth(): Promise<string> {
  // No-op: CLI session is managed by the datasphere CLI itself.
  // Users must explicitly say "log in to tenant" to authenticate.
  return '';
}
