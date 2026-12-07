# ADDED: the showcase agent server behind the doc pages' Code tabs (port 8262).
# agents/ is showcase/integrations/strands/src/agents and tools/ is showcase/shared/python/tools
# (CopilotKit repo, main), copied verbatim: the doc's `src/agents/*.py` snippets are excerpts of them.
# No doc page shows how they are served; the mounts below are the ones the showcase's own
# src/agent_server.py makes (same paths the Code-tab route.ts files call), without its CI-only
# diagnostics / header-forwarding middleware.
import os

from ag_ui_strands import create_strands_app
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

from agents.agent import build_showcase_agent
from agents.a2ui_dynamic import build_a2ui_dynamic_agent
from agents.a2ui_fixed import build_a2ui_fixed_schema_agent
from agents.byoc_hashbrown import build_byoc_hashbrown_agent
from agents.byoc_json_render import build_byoc_json_render_agent
from agents.interrupt_agent import build_interrupt_agent
from agents.reasoning_agent import build_reasoning_agent
from agents.voice_agent import build_voice_agent

app = create_strands_app(build_showcase_agent(), "/")
app.mount("/voice", create_strands_app(build_voice_agent(), "/"))
app.mount("/byoc-hashbrown", create_strands_app(build_byoc_hashbrown_agent(), "/"))
app.mount("/byoc-json-render", create_strands_app(build_byoc_json_render_agent(), "/"))
app.mount("/a2ui-fixed-schema", create_strands_app(build_a2ui_fixed_schema_agent(), "/"))
app.mount("/declarative-gen-ui", create_strands_app(build_a2ui_dynamic_agent(), "/"))
app.mount("/interrupt", create_strands_app(build_interrupt_agent(), "/"))
app.mount("/reasoning", create_strands_app(build_reasoning_agent(), "/"))


class HealthMiddleware(BaseHTTPMiddleware):  # same as the showcase: "/" is a catch-all, /health via middleware
    async def dispatch(self, request, call_next):
        if request.url.path == "/health" and request.method == "GET":
            return JSONResponse({"status": "ok"})
        return await call_next(request)


app.add_middleware(HealthMiddleware)

if __name__ == "__main__":
    import uvicorn

    uvicorn.run("server:app", host="0.0.0.0", port=int(os.getenv("PORT", "8262")))
