Audit and optimize Convex application performance.

## Instructions

1. Read `convex/_generated/ai/guidelines.md` for Convex API patterns
2. Gather signals: run `npx convex insights --details` if available, or audit from code
3. Identify the problem class and read the matching reference file
4. Scope one concrete user flow, trace every read and write
5. Apply fixes, then fix sibling functions touching the same tables
6. Verify no regressions

## Signal Routing

| Signal | Reference |
|--------|-----------|
| High bytes/docs read, JS filtering, unnecessary joins | `.claude/commands/references/convex-performance/hot-path-rules.md` |
| OCC conflict errors, write contention, mutation retries | `.claude/commands/references/convex-performance/occ-conflicts.md` |
| High subscription count, slow UI updates, re-renders | `.claude/commands/references/convex-performance/subscription-cost.md` |
| Function timeouts, transaction size errors, large payloads | `.claude/commands/references/convex-performance/function-budget.md` |
| General "it's slow" with no specific signal | Start with hot-path-rules.md |

## Guardrails

- Prefer simpler code when scale is small or signals are weak
- Don't recommend digest tables, document splitting, or migration-heavy rollouts without a measured signal
- A simple scan on a small table is often fine in Convex — don't over-engineer
- If the fix is invasive or migration-heavy, present options before editing

## Key Limits

- 1s user code execution (queries/mutations), 10m for actions
- 16 MiB read/write per transaction
- 32k docs scanned, 16k docs written per transaction
- 1 MiB per document, 16 MiB return value
