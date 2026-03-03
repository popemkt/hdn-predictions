import { describe, it, expect } from 'vitest';
import { hdnPredictionAgent } from './hdn-agent.js';

/**
 * Integration tests that call the LLM.
 * Set OPENAI_API_KEY in env to run. Skipped in CI by default.
 */
const hasApiKey = !!process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const describeIntegration = hasApiKey ? describe : describe.skip;

describeIntegration('HDN Agent Integration', () => {
  it('generates a prediction for a specific application', async () => {
    const response = await hdnPredictionAgent.generate(
      'Analyze application HDN-2024-003 and give me a prediction with attention points, lead time, and risk level.',
      { maxSteps: 10 },
    );

    expect(response.text).toBeTruthy();
    expect(response.text.length).toBeGreaterThan(100);
    // Should mention the high LTV issue
    expect(response.text.toLowerCase()).toMatch(/ltv|loan.to.value/);
  }, 60000);

  it('lists and summarizes pending applications', async () => {
    const response = await hdnPredictionAgent.generate(
      'List all pending applications and briefly summarize each one.',
      { maxSteps: 5 },
    );

    expect(response.text).toBeTruthy();
    expect(response.text).toContain('HDN-2024');
  }, 60000);
});
