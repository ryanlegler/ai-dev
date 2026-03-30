Plan and execute safe Convex schema and data migrations using the widen-migrate-narrow workflow.

## When to Use

- Adding required fields to existing tables
- Changing field types or structure
- Splitting or merging tables
- Renaming or deleting fields

## Instructions

1. Read `convex/_generated/ai/guidelines.md` for Convex API patterns
2. Read `.claude/commands/references/convex-migration/migration-patterns.md` for code examples
3. Read `.claude/commands/references/convex-migration/migrations-component.md` for the `@convex-dev/migrations` component
4. Identify the breaking change and plan the multi-deploy workflow
5. Follow the widen-migrate-narrow pattern below

## The Pattern: Widen → Migrate → Narrow

**Deploy 1 — Widen the schema:**
1. Update schema to allow both old and new formats (e.g., add optional new field)
2. Update code to handle both formats when reading
3. Update code to write the new format for new documents
4. Deploy

**Between deploys — Migrate data:**
5. Run migration to backfill existing documents
6. Verify all documents are migrated

**Deploy 2 — Narrow the schema:**
7. Update schema to require the new format only
8. Remove code that handled old format
9. Deploy

## Pitfalls

- Never make a field required before migrating existing data
- Don't use `.collect()` on large tables — use the migrations component for batching
- Write the new format BEFORE migrating, so documents created during migration aren't missed
- Use `dryRun: true` to validate migration logic before touching real data
- Prefer deprecating fields (`v.optional` + comment) over deleting them

## Reference Files

- `.claude/commands/references/convex-migration/migration-patterns.md`
- `.claude/commands/references/convex-migration/migrations-component.md`
