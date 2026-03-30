Set up Convex authentication with user management, identity mapping, and access control.

## Instructions

1. Check the repo for existing auth signals (dependencies like `@clerk/*`, `@workos-inc/*`, `@auth0/*`, env vars, `convex/auth.config.ts`)
2. If no provider is obvious, ask the user which they want: Convex Auth, Clerk, WorkOS AuthKit, Auth0, or custom JWT
3. Read the matching reference file from `.claude/commands/references/convex-auth/` before writing any code
4. Read `convex/_generated/ai/guidelines.md` for Convex API patterns
5. Follow official Convex docs as source of truth for current API details
6. Ask whether the user wants local-only or production-ready setup
7. Wire up the provider, protect backend functions, and verify the setup

## Reference Files

Read the matching file before proceeding:
- `.claude/commands/references/convex-auth/convex-auth.md` — Convex Auth (built-in)
- `.claude/commands/references/convex-auth/clerk.md` — Clerk
- `.claude/commands/references/convex-auth/workos-authkit.md` — WorkOS AuthKit
- `.claude/commands/references/convex-auth/auth0.md` — Auth0

## Critical Rules

- NEVER accept a userId as a function argument for auth. Always derive identity server-side via `ctx.auth.getUserIdentity()`
- Use `identity.tokenIdentifier` as the canonical stable identifier, not `identity.subject`
- When using an external provider, use `ConvexProviderWithAuth` not `ConvexProvider`
- For Convex Auth, follow its built-in auth tables — don't add a parallel users table
- After running provider init commands, verify generated files and complete post-init wiring

## Core Pattern

```ts
// Always verify identity server-side
export const getMyProfile = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    return await ctx.db
      .query("users")
      .withIndex("by_tokenIdentifier", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .unique();
  },
});
```
