# Doc: /strands/frontend-tools and /strands/generative-ui/tool-based, both blocks titled
# src/agents/chart_agent.py, verbatim.
# CHANGED: the page shows the SYSTEM_PROMPT block second; it is placed first so the name exists
# when the Agent is built (same file, same text).
SYSTEM_PROMPT = (
    "You are a data visualization assistant.\n"
    "When the user asks for a chart, call the frontend `render_bar_chart` "
    "tool with a concise title and a `data` array of `{label, value}` "
    "items.\n"
    "Keep chat responses brief and let the chart do the talking."
)

from strands import Agent
from strands.models.openai import OpenAIModel

from ag_ui_strands import StrandsAgent

strands_agent = Agent(
    model=OpenAIModel(model_id="gpt-6-luna"),
    system_prompt=SYSTEM_PROMPT,
    tools=[],
)

agui_agent = StrandsAgent(
    agent=strands_agent,
    name="chart_agent",
    description="Renders charts from data.",
)
