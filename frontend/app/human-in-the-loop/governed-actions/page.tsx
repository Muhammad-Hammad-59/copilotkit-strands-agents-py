"use client"; // HARNESS
// HARNESS page: the doc shows no page, provider or agent. Mounted under the quickstart's
// <CopilotKit agent="strands_agent"> (layout.tsx); the Strands adapter registers frontend tools as proxy tools.
import { CopilotChat } from "@copilotkit/react-core/v2";
import { GovernedActionApproval, GovernedActionTool } from "./governed";

export default function Page() {
  return (
    <>
      <GovernedActionApproval />
      <GovernedActionTool />
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </>
  );
}
