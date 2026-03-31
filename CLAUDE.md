# CLAUDE.md

## Stack

- Vite+ (unified toolchain) with pnpm
- React 19 + TypeScript
- React Router v7 (framework mode)
- Tailwind CSS v4 + shadcn/ui (Radix)
- Convex (backend/database)
- TanStack Query (only if needed beyond Convex's reactivity)
- Zod (schema validation)
- React Hook Form + @hookform/resolvers (forms)

## Commands

All commands go through `vp`. Never use pnpm/npm/npx directly.

| Command           | Purpose                             |
| ----------------- | ----------------------------------- |
| `vp install`      | Install dependencies                |
| `vp dev`          | Dev server                          |
| `vp check`        | Format + lint + typecheck           |
| `vp test`         | Run tests                           |
| `vp build`        | Production build                    |
| `vp preview`      | Preview production build            |
| `vp add <pkg>`    | Add a dependency                    |
| `vp remove <pkg>` | Remove a dependency                 |
| `vp dlx <cmd>`    | Run a one-off binary (replaces npx) |

Run `vp help` or `vp <command> --help` for more.

## Rules

- Import from `vite-plus`, not `vite` or `vitest` (e.g. `import { defineConfig } from 'vite-plus'`, `import { expect, test, vi } from 'vite-plus/test'`)
- Do not install vitest, oxlint, oxfmt, or tsdown directly — Vite+ wraps them
- shadcn components live in `app/components/ui/` — add with `vp dlx shadcn add <component>`
- Path alias: `~` maps to `app/`
- Convex functions go in `convex/` directory at project root

## Pitfalls

- `vp dev`, `vp build`, `vp test` always run the Vite+ built-in tool, not package.json scripts of the same name. To run a custom script, use `vp run <script>`.
- Do not run `vp vitest` or `vp oxlint` — they don't exist. Use `vp test` and `vp lint`.
- `vp lint --type-aware` works out of the box, no extra packages needed.

## CI

```yaml
- uses: voidzero-dev/setup-vp@v1
  with:
      cache: true
- run: vp check
- run: vp test
```

## Checklist

- Run `vp install` after pulling remote changes
- Run `vp check` and `vp test` to validate changes

<!-- convex-ai-start -->

This project uses Convex. When working on Convex code, read `convex/_generated/ai/guidelines.md` first.

<!-- convex-ai-end -->

THIS IS A TEST
THIS IS ANOTHER PART OF THE TEST
THIS IS A TEST
THIS IS ANOTHER PART OF THE TEST
THIS IS A TEST
THIS IS ANOTHER PART OF THE TEST
THIS IS A TEST
THIS IS ANOTHER PART OF THE TEST
THIS IS A TEST
THIS IS ANOTHER PART OF THE TEST
