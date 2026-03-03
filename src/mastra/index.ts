import { Mastra } from '@mastra/core';
import { hdnPredictionAgent } from './agents/hdn-agent.js';
import { hdnTools } from './tools/hdn-tools.js';

export const mastra = new Mastra({
  agents: { hdnPredictionAgent },
  tools: hdnTools,
});
