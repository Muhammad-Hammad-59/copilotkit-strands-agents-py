import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";
import { harnessAgents } from "../../../../harness/agents"; // ADDED: guide-page agent names (no doc step registers them)

const runtime = new CopilotRuntime({
  agents: {
    strands_agent: new HttpAgent({ url: "http://localhost:8261" }), // CHANGED: harness port 8261 (doc: http://localhost:8000, no override given)
    ...harnessAgents, // ADDED: guide-page agents (harness/agents.ts)
  },
  // [!code highlight:8]
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Threads are per-user. Without this, every visitor shares one history.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
