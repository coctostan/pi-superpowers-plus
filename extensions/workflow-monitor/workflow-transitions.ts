import type { Phase, TransitionBoundary } from "./workflow-tracker";

export type TransitionChoice = "next" | "fresh" | "skip" | "discuss";

/** Return true when phase-boundary handoff menus are explicitly suppressed.
 *
 * Autonomous moment launchers set this so `agent_end` can exit instead of
 * blocking on a TUI selection. Ordinary interactive sessions keep prompts.
 */
export function suppressBoundaryPrompts(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.PI_SUPERPOWERS_DISABLE_BOUNDARY_PROMPTS === "1";
}

export interface TransitionPrompt {
  boundary: TransitionBoundary;
  title: string;
  nextPhase: Phase;
  artifactPath: string | null;
  options: { choice: TransitionChoice; label: string }[];
}

const BASE_OPTIONS: TransitionPrompt["options"] = [
  { choice: "next", label: "Next step (this session)" },
  { choice: "fresh", label: "Fresh session → next step" },
  { choice: "skip", label: "Skip" },
  { choice: "discuss", label: "Discuss" },
];

export function getTransitionPrompt(boundary: TransitionBoundary, artifactPath: string | null): TransitionPrompt {
  switch (boundary) {
    case "design_committed":
      return {
        boundary,
        title: "Design committed. What next?",
        nextPhase: "plan",
        artifactPath,
        options: BASE_OPTIONS,
      };
    case "plan_ready":
      return {
        boundary,
        title: "Plan ready. What next?",
        nextPhase: "execute",
        artifactPath,
        options: BASE_OPTIONS,
      };
    case "execution_complete":
      return {
        boundary,
        title: "Execution complete. What next?",
        nextPhase: "verify",
        artifactPath,
        options: BASE_OPTIONS,
      };
    case "verification_passed":
      return {
        boundary,
        title: "Verification passed. What next?",
        nextPhase: "review",
        artifactPath,
        options: BASE_OPTIONS,
      };
    case "review_complete":
      return {
        boundary,
        title: "Review complete. What next?",
        nextPhase: "finish",
        artifactPath,
        options: BASE_OPTIONS,
      };
    default:
      return {
        boundary,
        title: "What next?",
        nextPhase: "plan",
        artifactPath,
        options: BASE_OPTIONS,
      };
  }
}
