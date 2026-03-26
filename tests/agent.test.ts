// agent.test.ts
// Tests for the agent pipeline — CLI execution is mocked so datasphere need not be installed
jest.mock('../src/cli', () => ({
  buildCLICommand: (intent: any) => intent.cliCommand,
  buildAndRunCLI: async (intent: any) => ({ cmd: intent.cliCommand, output: '(mocked output)' }),
  runCLICommand: jest.fn().mockResolvedValue('(mocked output)'),
}));

import { handleAgentInput } from '../src/agent';

describe('Agent Pipeline', () => {
  it('resolves "List all spaces" to datasphere spaces list', async () => {
    const result = await handleAgentInput({ text: 'List all spaces' });
    expect(result.cmd).toContain('datasphere spaces list');
    expect(result.output).toBe('(mocked output)');
  });

  it('resolves "Create a space called dev" to datasphere spaces create', async () => {
    const result = await handleAgentInput({ text: 'Create a space called dev' });
    expect(result.cmd).toContain('datasphere spaces create --name dev');
  });

  it('resolves "Run the daily_etl task chain" to datasphere tasks run', async () => {
    const result = await handleAgentInput({ text: 'Run the daily_etl task chain' });
    expect(result.cmd).toContain('datasphere tasks run --name daily_etl');
  });

  it('returns empty cmd for unrecognized input', async () => {
    const result = await handleAgentInput({ text: 'do something unrelated' });
    expect(result.cmd).toBe('');
  });
});
