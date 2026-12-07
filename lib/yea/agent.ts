import "server-only";

/** The chat needs a model key of its own. None is set for this project, so it ships switched off. */
export function agentState(): { on: boolean; reason: string } {
  if (process.env.ANTHROPIC_API_KEY) return { on: true, reason: "" };
  return { on: false, reason: "No model key is set for this project (ANTHROPIC_API_KEY). The panel, page context and pick mode are built. Set the key in Vercel and it answers read-only questions about what is on screen." };
}
