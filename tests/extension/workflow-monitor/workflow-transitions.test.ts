import { describe, expect, test } from "vitest";
import {
  getTransitionPrompt,
  suppressBoundaryPrompts,
} from "../../../extensions/workflow-monitor/workflow-transitions";

describe("workflow transitions", () => {
  test("design-committed prompt targets plan", () => {
    const p = getTransitionPrompt("design_committed", "docs/plans/x-design.md");
    expect(p.title).toMatch(/Design committed/i);
    expect(p.nextPhase).toBe("plan");
    expect(p.options).toHaveLength(4);
  });

  test("boundary suppression is opt-in and defaults off", () => {
    expect(suppressBoundaryPrompts({})).toBe(false);
    expect(suppressBoundaryPrompts({ PI_SUPERPOWERS_DISABLE_BOUNDARY_PROMPTS: "0" })).toBe(false);
    expect(suppressBoundaryPrompts({ PI_SUPERPOWERS_DISABLE_BOUNDARY_PROMPTS: "1" })).toBe(true);
  });
});
