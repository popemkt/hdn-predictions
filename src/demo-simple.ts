import 'dotenv/config';
import { hdnPredictionAgent } from './mastra/agents/hdn-agent.js';

async function main() {
  console.log('=== HDN Prediction Agent Demo ===\n');
  console.log('Calling agent...\n');

  const response = await hdnPredictionAgent.generate(
    'Analyze application HDN-2024-003. Get the application details, attention scenarios, and processing metrics, then give me a prediction.',
    { maxSteps: 10 },
  );

  console.log('=== Response ===\n');
  console.log(response.text);
  console.log('\n=== Steps ===');
  console.log(`Total steps: ${response.steps?.length ?? 0}`);
}

main().catch(console.error);
