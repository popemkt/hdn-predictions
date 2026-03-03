import 'dotenv/config';
import { hdnPredictionAgent } from './mastra/agents/hdn-agent.js';

async function main() {
  console.log('=== HDN Prediction Agent Demo ===\n');

  console.log('--- Analyzing HDN-2024-003 (high LTV, low credit score) ---\n');
  const r1 = await hdnPredictionAgent.generate(
    'Analyze application HDN-2024-003 and provide a full prediction with attention points, estimated lead time, risk level, and recommendation.',
    { maxSteps: 10 },
  );
  console.log(r1.text);

  console.log('\n\n--- Listing all pending applications ---\n');
  const r2 = await hdnPredictionAgent.generate(
    'List all pending applications and briefly summarize the key risks for each.',
    { maxSteps: 5 },
  );
  console.log(r2.text);
}

main().catch(console.error);
