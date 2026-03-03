# HDN Predictions

AI agent that analyzes HDN (Hypotheken Data Netwerk) mortgage applications and generates predictions for underwriters: attention points, estimated lead times, risk levels, and recommendations.

Built with [Mastra](https://mastra.ai), powered by Gemini 2.5 Flash.

## Setup

```bash
npm install
cp .env.example .env
# Add your GOOGLE_GENERATIVE_AI_API_KEY to .env
```

## Run

```bash
# API server on http://localhost:4111
npm run dev

# Quick single-prompt demo
npm run demo

# Multi-prompt demo
npm run demo:full
```

## API

Start the server with `npm run dev`, then use `requests.http` (VS Code REST Client) or curl:

```bash
# Health check
curl http://localhost:4111/health

# List applications
curl http://localhost:4111/applications
curl http://localhost:4111/applications?status=pending

# Get prediction (use "sample" for a default high-risk example)
curl -s http://localhost:4111/predict \
  -H 'Content-Type: application/json' \
  -d '{"applicationId": "sample"}'

# Predict for a specific application
curl -s http://localhost:4111/predict \
  -H 'Content-Type: application/json' \
  -d '{"applicationId": "HDN-2024-002"}'
```

## Test

```bash
# Unit tests (16 tests, no API key needed)
npm test

# Integration tests (calls the LLM, needs API key)
npm run test:integration
```

## Project Structure

```
src/
├── server.ts                             # Hono API server
├── demo.ts                               # Multi-prompt demo script
├── demo-simple.ts                        # Single-prompt demo script
├── types/hdn.ts                          # TypeScript types
└── mastra/
    ├── index.ts                          # Mastra instance
    ├── agents/
    │   ├── hdn-agent.ts                  # Prediction agent
    │   ├── hdn-agent.test.ts             # Unit tests
    │   └── hdn-agent.integration.test.ts # LLM integration tests
    └── tools/
        ├── hdn-tools.ts                  # 4 tools (get app, list apps, attention scenarios, metrics)
        └── hdn-tools.test.ts             # 14 tool unit tests
```

## Swapping LLM Provider

Change the model string in `src/mastra/agents/hdn-agent.ts`:

```ts
model: 'google/gemini-2.5-flash',    // current
model: 'openai/gpt-4.1-mini',        // OpenAI (set OPENAI_API_KEY)
model: 'anthropic/claude-sonnet-4-6', // Anthropic (set ANTHROPIC_API_KEY)
```

## Next Steps

- Replace sample data in `src/mastra/tools/hdn-tools.ts` with real API/DB calls
- Plug in memory bank (memU) for attention scenarios
- Add MCP servers for system interaction (`@mastra/mcp` is installed)
- Build web frontend to display predictions
