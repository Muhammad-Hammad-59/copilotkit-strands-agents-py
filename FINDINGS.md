# Findings: CopilotKit docs, AWS Strands (Python) + React

Open doc defects for https://docs.copilotkit.ai/strands (React pages, Python tab only), found by following each page verbatim in this harness. Page statuses come from the team QA status document (Flow A2); no probe has been run.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/react-ui` 1.90.2 (npm latest), `@ag-ui/client` 1.0.2 (the doc's pin), Next.js 16.4.5, React 19.3.0 · `strands-agents[OpenAI]` 1.69.0, `ag-ui-strands` 1.1.0, FastAPI 0.165.2 · Python 3.12+ (uv), Node 20+ · Microsoft Windows 10 Home · docs snapshot 2026-12-07. CI installs npm `latest` CopilotKit / AG-UI and PyPI latest `ag-ui-*` each run (`VERSIONS.md`).

## Dev blockers

### [Governed Action Approval UI](https://docs.copilotkit.ai/strands/human-in-the-loop/governed-actions)

**#1** Only a LangGraph Python implementation of the governed action is given; there is no Strands agent for it.
- **Doc:** the page's only agent (`agent.py`) is `from langgraph.types import interrupt` ...
- **Result (team status document):** ❌. Not filmed.

### [Fixed Schema A2UI](https://docs.copilotkit.ai/strands/generative-ui/a2ui/fixed-schema)

**#2** The fixed-schema flight surface does not work as documented.
- **Result (team status document):** ❌ "Not Working" (no reason recorded in the document). Not filmed.

## Minor notes

- **#3** Components and surfaces: the runtime snippet uses `BuiltInAgent`; with a Strands agent the UI renders only when the runtime points an `HttpAgent` at the agent (the page's "Do step 3 only" path, used here). The Strands setup is never shown (team doc note).
- **#4** Frontend Tools / Components as Tools: `chart_agent.py` uses `SYSTEM_PROMPT` in step 1 and defines it only in step 2; on Frontend Tools the prompt tells the model to call `render_bar_chart`, while the page's own tool is `change_background`.
- **#5** Dynamic Schema A2UI: the "hand it a model" block is LangGraph Python (`from ag_ui_langgraph import get_a2ui_tools`).
- **#6** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them and registers the agent as `default`, while the quickstart provider targets `strands_agent`.
- **#7** Open, close, and feedback: `analytics` is used but never defined.
- **#8** Headless UI logs `[langgraph-python:headless-simple]` (wrong framework label).
- **#9** Snippets lean on pieces the page never defines: Slots (placeholder components), Markdown Rendering (`.my-link` / `.my-heading` styles), Open Generative UI (`VISUALIZATION_DESIGN_SKILL`), Surfaces (`Product` / `ProductRow`), WebMCP (`searchOrders`).
- **#10** Dead link: Shared State, Render agent state in your app, Agent Read-Only Context and Sub-agents link to "State streaming" (`/strands/shared-state/streaming`), which is a 404.
- **#11** Programmatic Control: the section "Resolving a LangGraph interrupt from a button" describes the LangGraph adapter.
- **#12** The Code-tab agents (`src/agents/agent.py`, quoted on Tool Call Rendering, Shared State and Sub-agents) import modules no page shows: the `tools` package ("symlinked at project root → ../../shared/python/tools"), `agents.gen_ui_agent`, `agents.a2ui_generate`, `agents.todo_state_sync`, and the server that mounts `/interrupt/`, `/reasoning/`, `/declarative-gen-ui/`, `/a2ui-fixed-schema/`, `/byoc-hashbrown/`, `/byoc-json-render/`, `/voice/` (harness: `backend/showcase/`, copied from the showcase).
- **#13** Quickstart: the doc's `main.py` hardcodes `port=8000` in `uvicorn.run` with no override; the Next.js `CopilotKit` provider logs `require('node:crypto').randomUUID()` "unstable value in a Client Component" on every route.
