// index.ts
// Interactive CLI entrypoint for the SAP Datasphere Agent
import * as readline from 'readline';
import { handleAgentInput } from './agent';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

console.log('SAP Datasphere CLI Agent');
console.log('Type your request in natural language. Type "exit" to quit.\n');

function prompt() {
  process.stdout.write('> ');
}

prompt();

rl.on('line', async (line) => {
  const text = line.trim();
  if (!text) { prompt(); return; }
  if (text.toLowerCase() === 'exit') {
    console.log('Goodbye.');
    process.exit(0);
  }
  let isLogin = /log in to (?:the )?(?:\w+ )?tenant/i.test(text);
  if (isLogin) rl.pause();
  try {
    const result = await handleAgentInput({ text });
    if (!result.cmd && !result.output) {
      console.log('Sorry, I did not understand that request. Please try rephrasing.\n');
    } else if (!result.cmd && result.output) {
      // Guidance message — no command was run
      console.log(`\n${result.output}\n`);
    } else {
      // Mask client secret in displayed command
      let displayCmd = result.cmd;
      displayCmd = displayCmd.replace(/(--client-secret\s+)("[^"]+"|'[^']+'|\S+)/, '$1"*****"');
      console.log(`\nIntent   : ${text}`);
      console.log(`Command  : ${displayCmd}`);
      console.log(`Output   : ${result.output || '(no output)'}\n`);
    }
  } catch (err: any) {
    console.error(`Error: ${err?.message ?? String(err)}\n`);
  } finally {
    if (isLogin) {
      rl.resume();
      prompt();
    } else {
      prompt();
    }
  }
});
