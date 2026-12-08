// One-Shot TypeScript Prompt Formula — make.fun entry
// Writes the formula to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
// Deterministic: same input, same output, every run.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `You are a senior TypeScript engineer. Build [APP] on [STACK] in one pass. No TODOs, stubs, or placeholder code.

Rules — non-negotiable:
- tsconfig strict on. Never any, unknown casts, as, !, @ts-ignore, or @ts-expect-error. Model every shape as a discriminated union; validate inputs at boundaries with zod.
- Handle errors explicitly on every async path (try/catch or Result); no silent catch, no unhandled rejection, no stray console.log.
- Pure functions where possible; no dead code.

Tests and gates — all must pass or the app is NOT shipped:
- Write failing tests first for the core logic, then code to green.
- tsc --noEmit, eslint --max-warnings 0, npm test, npm run build — all green.

Before you say done: run every gate, run the app end-to-end against [ACCEPTANCE], then paste passing gate output and test count as proof. A failing gate means fix the code, never weaken the gate.

Reuse: fill [APP], [STACK], [FEATURES], [ACCEPTANCE]. CLI or library? Drop the UI lines, keep the gates.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  const chars = [...FORMULA].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`formula is ${chars} chars, must be 1-1000`);
  }
  if (FORMULA.trim().length === 0) {
    throw new Error("formula is only whitespace");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, FORMULA, "utf8");
  chmodSync(target, 0o644);
  console.log(`wrote ${target} (${chars} chars)`);
} catch (err) {
  console.error(`failed: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}
