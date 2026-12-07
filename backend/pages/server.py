# ADDED: serves the agent the guide pages' own prose gives (port 8263). No page shows how it is served;
# it is mounted the way the quickstart serves its agent (create_strands_app).
from ag_ui_strands import create_strands_app
from fastapi import FastAPI

from chart_agent import agui_agent as chart_agent  # frontend-tools, generative-ui/tool-based

app = FastAPI()
app.mount("/chart-agent", create_strands_app(chart_agent, "/"))


@app.get("/ping")
def ping():
    return {"status": "healthy"}
