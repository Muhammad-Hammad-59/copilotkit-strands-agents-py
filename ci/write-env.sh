#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the Strands agents will fail"
# The doc says `export OPENAI_API_KEY=...`; start-all.sh loads backend/.env with uv --env-file.
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > backend/.env
# AGENT_URL: the Code-tab routes' own override (doc default http://localhost:8000); the showcase server.
printf 'AGENT_URL=http://localhost:8262\n' > frontend/.env.local
# The quickstart runtime's CopilotKitIntelligence key (doc: `npx copilotkit@latest project select` writes it).
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env.local; else echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; quickstart and threads pages need it"; fi
# Voice page transcription key (doc: OPENAI_TRANSCRIPTION_API_KEY), same OpenAI key.
printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env.local
