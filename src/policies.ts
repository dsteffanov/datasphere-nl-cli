// policies.ts
// Confirmation and destructive command gating
import { Intent } from './types';

async function promptUserForMissingFields(questions: Array<{ header: string; question: string }>): Promise<Record<string, string>> {
  const answers: Record<string, string> = {};
  for (const question of questions) {
    // Replace mocked responses with real user interaction
    console.log(question.question);
    const response = await new Promise<string>((resolve) => {
      process.stdin.once('data', (data) => resolve(data.toString().trim()));
    });
    answers[question.header] = response;
  }
  return answers;
}

export async function confirmIfNeeded(intent: Intent): Promise<void> {
  if (!intent.requiresConfirmation) return;

  const cmd = intent.cliCommand;
  process.stdout.write(`\n⚠️  Destructive operation: ${cmd}\nAre you sure? (yes/no) `);

  const answer = await new Promise<string>((resolve) => {
    process.stdin.once('data', (data) => resolve(data.toString().trim().toLowerCase()));
  });

  if (answer !== 'yes' && answer !== 'y') {
    throw new Error('Operation cancelled by user.');
  }
}

export async function validateIntent(intent: Intent): Promise<boolean> {
  const missingFields: string[] = [];

  // Example validation for table creation
  if (intent.action === 'create' && intent.objectType === 'local-tables') {
    if (!intent.params.space) missingFields.push('space');
    if (!intent.params.name) missingFields.push('technical name');
    if (!intent.params.columns || intent.params.columns.length === 0)
      missingFields.push('at least one column definition');
  }

  if (missingFields.length > 0) {
    const questions = missingFields.map((field) => ({
      header: field,
      question: `Please provide the ${field} for this operation.`,
    }));

    const answers = await promptUserForMissingFields(questions);

    // Merge answers back into intent.params
    for (const [key, value] of Object.entries(answers)) {
      intent.params[key] = value;
    }
  }

  return true;
}
