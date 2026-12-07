/**
 * Group C pages (shared state, HITL, WebMCP, sub-agents) of docs.copilotkit.ai/strands.
 * Agents: backend/showcase (8262), registered in frontend/harness/agents.ts.
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: 'Shared State - read and write', videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state-read-write',
    ideFile: 'backend/showcase/agents/agent.py', startLine: 1158, endLine: 1256,
    extraTabs: [{ filePath: 'frontend/app/shared-state-read-write/page.tsx', startLine: 40, endLine: 70 }],
    prompt: 'Remember that I love hiking. Also, what is my name?',
    waitAfterPromptMs: 20000, // recorder: the text reply lands before set_notes fills the scratch pad, so a shorter wait ends the take mid-run
  },
  {
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderAgentState',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app/harness', // ✅: harness copy with agent="strands_agent" (minor note)
    ideFile: 'frontend/components/Canvas.tsx', startLine: 20, endLine: 54,
    extraTabs: [
      { filePath: 'frontend/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/shared-state/rendering-in-app/harness/page.tsx', startLine: 1, endLine: 16 },
    ],
    prompt: 'Hi! What can you see?',
  },
  {
    id: 'agent-readonly', name: 'Shared State - Agent Read-Only Context', videoName: 'AgentReadOnly',
    docPath: 'shared-state/agent-readonly', route: 'readonly-state-agent-context',
    ideFile: 'frontend/app/readonly-state-agent-context/page.tsx', startLine: 1, endLine: 74,
    prompt: 'What do you know about me from my context?',
  },
  {
    id: 'human-in-the-loop', name: 'Human in the Loop - useHumanInTheLoop', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'hitl-in-chat',
    ideFile: 'frontend/app/hitl-in-chat/page.tsx', startLine: 1, endLine: 67,
    prompt: 'Please book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'use-interrupt', name: 'Human in the Loop - Pausing the Agent for Input', videoName: 'UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: 'gen-ui-interrupt',
    ideFile: 'backend/showcase/agents/interrupt_agent.py', startLine: 1, endLine: 108,
    extraTabs: [{ filePath: 'frontend/app/gen-ui-interrupt/page.tsx', startLine: 1, endLine: 155 }],
    prompt: 'Book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'headless-interrupts', name: 'Human in the Loop - Headless Interrupts', videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: 'interrupt-headless',
    ideFile: 'frontend/app/interrupt-headless/page.tsx', startLine: 1, endLine: 120,
    extraTabs: [{ filePath: 'backend/showcase/agents/interrupt_agent.py', startLine: 1, endLine: 108 }],
    prompt: 'Book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'governed-actions', name: 'Human in the Loop - Governed Actions', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 20, endLine: 60,
    prompt: 'Send an email to bob@example.com saying the invoice is paid. Ask for approval first with approve_governed_action (verdict require_approval).',
  },
  {
    id: 'webmcp', name: 'Browser Agents - WebMCP', videoName: 'WebMCP',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 35,
    prompt: 'Which of my orders are shipped?',
  },
  {
    id: 'subagents', name: 'Multi-Agent - Sub-Agents', videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: 'subagents',
    ideFile: 'backend/showcase/agents/agent.py', startLine: 409, endLine: 615,
    extraTabs: [{ filePath: 'frontend/app/subagents/page.tsx', startLine: 1, endLine: 95 }],
    prompt: 'Write a short blog post about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
