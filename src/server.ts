import 'dotenv/config';
import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { hdnPredictionAgent } from './mastra/agents/hdn-agent.js';
import { hdnTools } from './mastra/tools/hdn-tools.js';

const app = new Hono();

app.get('/health', (c) => c.json({ status: 'ok' }));

app.get('/applications', async (c) => {
  const status = (c.req.query('status') ?? 'all') as any;
  const result = await hdnTools.listApplications.execute({ status });
  return c.json(result);
});

app.post('/predict', async (c) => {
  const body = await c.req.json();
  let applicationId: string = body.applicationId;

  if (!applicationId || applicationId === 'sample') {
    applicationId = 'HDN-2024-003';
  }

  const result = await hdnPredictionAgent.generate(
    `Analyze application ${applicationId}. Get the application details, attention scenarios, and processing metrics. Then provide a prediction with: attention points, estimated lead time, risk level, and recommendation.`,
    { maxSteps: 10 },
  );

  return c.json({
    applicationId,
    prediction: result.text,
    steps: result.steps?.length ?? 0,
  });
});

const port = 4111;
serve({ fetch: app.fetch, port }, () => {
  console.log(`HDN Prediction API running on http://localhost:${port}`);
});
