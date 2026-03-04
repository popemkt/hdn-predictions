# AI Agent Frameworks Comparison (March 2026)

## Current Mastra Usage in This Repo

| Feature | Used? |
|---|---|
| Agent + tool calling | Yes |
| Zod schemas for tools | Yes |
| `maxSteps` agentic loop | Yes |
| Memory / conversation history | No |
| Semantic recall (RAG) | No |
| Working memory | No |
| Workflows (graphs/branching) | No |
| Agent networks (multi-agent) | No |
| Streaming | No |
| Structured output | No |
| Evals | No |

Using ~20% of Mastra's capabilities. Fine for the stateless prediction API use case, but room to grow.

---

## Framework Landscape

### Tier 1: Most Mature / Powerful

| Framework | Language | Best For | Weakness |
|---|---|---|---|
| **LangGraph** | Python (+ JS) | Complex stateful agents, human-in-the-loop, enterprise | Steep learning curve, verbose |
| **OpenAI Agents SDK** | Python | Fastest to prototype, tight OpenAI integration | Vendor lock-in to OpenAI models |
| **CrewAI** | Python | Multi-agent role-based collaboration | Less fine-grained control |

### Tier 2: Strong Contenders

| Framework | Language | Best For | Weakness |
|---|---|---|---|
| **Mastra** | TypeScript only | TS-native teams, clean DX, good memory system | No Python, agent networks experimental, no durable execution |
| **AutoGen (AG2)** | Python | Research-grade multi-agent conversations | Complex setup, academic-feeling |
| **Vercel AI SDK** | TypeScript | Streaming UI, frontend-focused agents | Lower-level, no workflows/memory built in |

---

## Where Mastra Genuinely Shines

- **Best TypeScript-native option** — LangChain's JS version feels like a Python port, Mastra doesn't
- **Observational memory** — semantic recall + working memory outperforms RAG baselines, cuts token costs by up to 10x
- **Clean abstractions** — agents, tools, workflows, memory all feel cohesive
- **Real production use** — Marsh McLennan deployed to 75K employees, SoftBank built Satto Workspace on it

## Where Mastra Falls Short

1. **No durable execution** — server crash mid-workflow = no built-in resume. LangGraph and Calljmp handle this
2. **Agent networks are experimental** — multi-agent delegation works but isn't battle-tested
3. **TypeScript only** — most cutting-edge AI/ML research lands in Python first
4. **Smaller ecosystem** — LangGraph has 34.5M monthly downloads. Mastra is much smaller
5. **No built-in human-in-the-loop** — LangGraph has first-class approval/review steps

---

## Mastra Features Available But Not Used

### 1. Memory (conversation continuity)
```typescript
import { Memory } from '@mastra/memory'
import { LibSQLStore, LibSQLVector } from '@mastra/libsql'

const memory = new Memory({
  storage: new LibSQLStore({ url: 'file:memory.db' }),
  vector: new LibSQLVector({ url: 'file:vector.db' }),
  embedder: 'openai/text-embedding-3-small',
  options: {
    lastMessages: 20,
    semanticRecall: { topK: 3 },
    workingMemory: { enabled: true, template: `...` }
  },
})
```

### 2. Agent Networks (multi-agent delegation)
```typescript
const stream = await routingAgent.network('Research dolphins then write a report')
for await (const chunk of stream) { console.log(chunk) }
```

### 3. Workflows (deterministic multi-step pipelines)
```typescript
createWorkflow({ id: 'research-pipeline' })
  .then(gatherDataStep)
  .branch([
    [async ({ inputData }) => inputData.needsDeepDive, deepAnalysisStep],
    [async ({ inputData }) => !inputData.needsDeepDive, quickSummaryStep],
  ])
  .then(finalReportStep)
  .commit()
```

### 4. Structured Output
```typescript
const result = await agent.stream('Analyze this application', {
  structuredOutput: { schema: z.object({
    riskLevel: z.enum(['low', 'medium', 'high']),
    findings: z.array(z.string()),
    confidence: z.number(),
  })}
})
```

---

## Recommendation for Multi-Turn Research Agent

| If you... | Use |
|---|---|
| Want to stay in TypeScript (current repo) | **Mastra** — add memory + more tools |
| Want most powerful/flexible option | **LangGraph** — most control over state, loops, human-in-the-loop |
| Want fast multi-agent with roles | **CrewAI** — "researcher", "analyst", "writer" out of the box |
| Want simplest path with OpenAI | **OpenAI Agents SDK** — lowest friction |

**Pragmatic move**: Stay with Mastra, add memory + better tools. Only hit ceiling if you need durable long-running execution or complex human-in-the-loop.

---

## Lightweight Runtimes & Coding Agents (ZeroClaw, Pi)

These are **different categories** than Mastra — not direct competitors.

### Pi Agent (powers OpenClaw, 145K+ GitHub stars)

- **What it is**: A minimal coding agent CLI (like Claude Code), not an app-building framework
- **Philosophy**: <1000 token system prompt, 4 tools (read, write, edit, bash), "LLMs already know what coding agents are"
- **Strengths**: Composable TypeScript extensions, 324 models / 20+ providers, session branching, context-efficient
- **Limitation**: No MCP support (by design), no domain tools, no memory/RAG, not an API server
- **Use for**: Developing code faster (could use Pi to build your Mastra agent)

### ZeroClaw (Rust-based agent runtime)

- **What it is**: Ultra-lightweight agent daemon (~3.4MB, <5MB RAM, <10ms boot)
- **Strengths**: Runs on $10 edge hardware, security-first, swappable providers via TOML
- **Limitation**: No multi-agent yet (Q2 2026), no built-in memory/RAG/workflows, minimal UI, Rust stack
- **Use for**: Ops/infra teams needing tiny secure agent daemons on edge devices

### Category Comparison

| | Pi Agent | ZeroClaw | Mastra |
|---|---|---|---|
| Category | Coding copilot | Agent runtime | Agent framework |
| Use case | Help devs write code | Run agents on edge | Build AI applications |
| Custom domain tools | No (4 built-in) | Via TOML config | Unlimited (TypeScript) |
| Memory/RAG | Session only | DIY | Built-in |
| Workflows | No | No | Yes |
| Serve users via API | No | Gateway mode | Yes |
| Multi-agent | No | Not yet | Experimental |
| Stack fit (this repo) | Dev tool only | Rust mismatch | Perfect (TypeScript) |

**Verdict**: Pi and ZeroClaw don't replace Mastra for building domain-specific AI agents. Pi could be a useful dev tool alongside your Mastra work.

---

## Sources

- [AI Agent Frameworks Comparison - Turing](https://www.turing.com/resources/ai-agent-frameworks)
- [Best Open Source Agent Frameworks - Firecrawl](https://www.firecrawl.dev/blog/best-open-source-agent-frameworks)
- [AI Agent Comparison - Langfuse](https://langfuse.com/blog/2025-03-19-ai-agent-comparison)
- [Mastra Observational Memory vs RAG](https://www.techbuddies.io/2026/02/12/how-mastras-observational-memory-beats-rag-for-long-running-ai-agents/)
- [AI Agent Showdown 2026 - DEV Community](https://dev.to/topuzas/the-great-ai-agent-showdown-of-2026-openai-autogen-crewai-or-langgraph-1ea8)
- [Mastra Alternatives - Calljmp](https://dev.to/anna_chaykovskaya_9ad7aea/best-alternatives-to-mastra-ai-and-why-calljmp-stands-out-1j7p)
- [Pi: The Minimal Agent Within OpenClaw - Armin Ronacher](https://lucumr.pocoo.org/2026/1/31/pi/)
- [Pi Agent Revolution - atal upadhyay](https://atalupadhyay.wordpress.com/2026/02/24/pi-agent-revolution-building-customizable-open-source-ai-coding-agents-that-outperform-claude-code/)
- [Pi Coding Agent - Mario Zechner](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)
- [ZeroClaw GitHub](https://github.com/zeroclaw-labs/zeroclaw)
- [ZeroClaw Review - SparkCo](https://sparkco.ai/blog/zeroclaw-review-the-rust-based-openclaw-alternative-with-99-smaller-footprint)
- [Pi vs Claude Code Comparison](https://github.com/disler/pi-vs-claude-code)
