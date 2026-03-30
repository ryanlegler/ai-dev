Design and build a Convex component with isolated tables, clear boundaries, and app-facing wrappers.

## Instructions

1. Ask what the user is building and confirm the goal
2. Read `convex/_generated/ai/guidelines.md` for Convex API patterns
3. Choose the shape: local (default), packaged (npm), or hybrid
4. Read the matching reference from `.claude/commands/references/convex-component/`
5. Plan tables, public API, boundaries, and app wrappers
6. Implement and wire up with `app.use(...)`

## Reference Files

Read exactly one after confirming the goal:
- `.claude/commands/references/convex-component/local-components.md` — default, app-only
- `.claude/commands/references/convex-component/packaged-components.md` — npm packages
- `.claude/commands/references/convex-component/hybrid-components.md` — advanced, local + shared lib
- `.claude/commands/references/convex-component/advanced-patterns.md` — function handles, validators, class wrappers

## Critical Rules

- Auth stays in the app — `ctx.auth` is not available inside components
- Env vars stay in the app — component functions can't read `process.env`
- Pass parent app IDs as `v.string()` across the boundary, not `v.id("parentTable")`
- Import from the component's own `./_generated/server`, not the app's
- Never expose component functions directly to clients — create app wrappers
- Mount HTTP routes in the app's `convex/http.ts`, not the component
- Add `args` and `returns` validators to all public component functions
