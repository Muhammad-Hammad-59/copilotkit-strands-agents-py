# AWS Strands (Python) + react harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + AWS Strands (Python) (react): https://docs.copilotkit.ai/strands. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **3260**: frontend (Next.js; Copilot Runtime at /api/copilotkit)
  - **8261**: quickstart agent (backend/main.py)
  - **8262**: showcase agent server (backend/showcase: Code-tab agents; frontend AGENT_URL)
  - **8263**: page agents from the guide pages' own snippets (backend/pages)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Built from the openai-agents-python/react reference; the frontend's Strands routes follow the strands-typescript/react harness. The doc pages carry Python/TypeScript tabs: only the Python tab is implemented.
- The agent backend is Python (`strands-agents[OpenAI]` + `ag-ui-strands`, FastAPI), started with `uv run`; the doc's port 8000 is overridden in `main.py`.
- `backend/showcase/` is the CopilotKit showcase's `integrations/strands/src/agents` + `shared/python/tools`, copied verbatim (the Code tabs' source).
- `npm run dev` never type-checks: TS errors are build-only findings.
- Env: backend/.env OPENAI_API_KEY; frontend/.env.local AGENT_URL=http://localhost:8262, CPK_INTELLIGENCE_API_KEY, OPENAI_TRANSCRIPTION_API_KEY.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
