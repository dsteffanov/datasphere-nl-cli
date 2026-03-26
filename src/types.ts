// types.ts
export interface AgentInput {
  text: string;
}

export interface Intent {
  domain: string;
  action: string;
  objectType?: string; // Added objectType to represent modeling object types
  params: {
    objectType?: string; // Strongly typed params to include objectType
    [key: string]: any;
  };
  cliCommand: string;
  requiresConfirmation?: boolean;
}

export interface AgentResult {
  cmd: string;
  output: string;
}
