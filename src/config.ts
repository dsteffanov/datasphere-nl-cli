// config.ts
// Loads and validates environment variables
import dotenv from 'dotenv';
dotenv.config();

export function getEnv(key: string, required = true): string | undefined {
  const value = process.env[key];
  if (required && !value) throw new Error(`Missing required env var: ${key}. Please set it in your .env file.`);
  return value;
}

export function getConfig() {
  return {
    // Required
    host:              getEnv('DSP_HOST'),
    clientId:          getEnv('DSP_CLIENT_ID'),
    clientSecret:      getEnv('DSP_CLIENT_SECRET'),
    // Optional
    authorizationUrl:  getEnv('DSP_AUTHORIZATION_URL', false),
    tokenUrl:          getEnv('DSP_TOKEN_URL', false),
    authorizationFlow: getEnv('DSP_AUTHORIZATION_FLOW', false) ?? 'authorization_code',
    browser:           getEnv('DSP_BROWSER', false) ?? 'chrome',
    // Agent defaults
    defaultSpace:      getEnv('DSP_DEFAULT_SPACE', false),
    envName:           getEnv('DSP_ENV_NAME', false) ?? 'dev',
  };
}
