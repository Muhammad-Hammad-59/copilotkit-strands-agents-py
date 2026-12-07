// ADDED: agent names the guide pages use but no doc step registers on the quickstart runtime.
// The Code tab's own runtime (src/app/api/copilotkit/route.ts) registers these names on the shared
// showcase backend (`${AGENT_URL}/`, dedicated paths for interrupt and reasoning); the same mapping
// is applied here. AGENT_URL is the Code-tab routes' own override (frontend/.env.local: the
// showcase server on 8262; the doc's default 8000 is never used).
import { HttpAgent } from "@ag-ui/client";

const AGENT_URL = process.env.AGENT_URL || "http://localhost:8262"; // CHANGED: harness default (doc: http://localhost:8000)
const showcase = (path = "/") => new HttpAgent({ url: `${AGENT_URL}${path}` });
const PAGES = "http://localhost:8263"; // ADDED: agents the guide pages' prose gives (backend/pages)
const QUICKSTART = "http://localhost:8261"; // ADDED: the quickstart agent, for pages that show no agent at all

export const harnessAgents: Record<string, HttpAgent> = {
  agentic_chat: showcase(), // prebuilt-components/chat
  "prebuilt-sidebar": showcase(), // prebuilt-components/sidebar
  "prebuilt-popup": showcase(), // prebuilt-components/popup
  "chat-customization-css": showcase(), // custom-look-and-feel/css
  "chat-slots": showcase(), // custom-look-and-feel/slots
  "headless-simple": showcase(), // custom-look-and-feel/headless-ui
  "headless-complete": showcase(), // custom-look-and-feel/headless-ui
  "reasoning-default": showcase("/reasoning/"), // generative-ui/reasoning, reasoning-messages
  "reasoning-custom": showcase("/reasoning/"), // generative-ui/reasoning, reasoning-messages
  "tool-rendering": showcase(), // generative-ui/tool-rendering
  "tool-rendering-default-catchall": showcase(), // generative-ui/tool-rendering
  "tool-rendering-custom-catchall": showcase(), // generative-ui/tool-rendering
  "readonly-state-agent-context": showcase(), // shared-state/agent-readonly
  "shared-state-read-write": showcase(), // shared-state
  "hitl-in-chat": showcase(), // human-in-the-loop
  subagents: showcase(), // multi-agent/subagents
  "gen-ui-interrupt": showcase("/interrupt/"), // human-in-the-loop/useInterrupt
  "interrupt-headless": showcase("/interrupt/"), // human-in-the-loop/headless, programmatic-control
  frontend_tools: new HttpAgent({ url: `${PAGES}/chart-agent` }), // frontend-tools (the page's own agent.ts)
  "gen-ui-tool-based": new HttpAgent({ url: `${PAGES}/chart-agent` }), // generative-ui/tool-based (same agent.ts)
  "my-agent": new HttpAgent({ url: QUICKSTART }), // multimodal-attachments (never registered by the page)
  programmatic_control: new HttpAgent({ url: QUICKSTART }), // programmatic-control (AgentTrigger's agentId)
  default: new HttpAgent({ url: QUICKSTART }), // threads drawer: its provider names no agent (the Code-tab runtime also registers "default")
};
