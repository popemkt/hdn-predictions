import { describe, it, expect } from 'vitest';
import { hdnPredictionAgent } from './hdn-agent.js';

describe('HDN Prediction Agent', () => {
  it('is configured with correct id and name', () => {
    expect(hdnPredictionAgent.id).toBe('hdn-prediction-agent');
    expect(hdnPredictionAgent.name).toBe('HDN Prediction Agent');
  });

  it('exports a valid Agent instance', () => {
    expect(hdnPredictionAgent).toBeDefined();
    expect(typeof hdnPredictionAgent.generate).toBe('function');
    expect(typeof hdnPredictionAgent.stream).toBe('function');
  });
});
