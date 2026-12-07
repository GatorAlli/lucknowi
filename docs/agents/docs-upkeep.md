# Maintaining the agent docs

- `AGENTS.md` holds what every task needs. Put instructions that apply only to some tasks in a file in `docs/agents/`, and link it from the table in section 2.
- Do not copy content between `AGENTS.md`, `CLAUDE.md` and `docs/agents/`. Link to it.
- In the file structure tree, give every entry a `# what it is for` comment. Leave out generated and ignored items (`node_modules`, `.next`, `.env*`, `*.tsbuildinfo`, `next-env.d.ts`) and the files inside each installed skill.
- Keep the `<!-- BEGIN:nextjs-agent-... -->` blocks verbatim at the bottom of `AGENTS.md`. Hand-written content goes above them. `next dev` writes them.
- Check the tree against the files Git sees: `git ls-files --cached --others --exclude-standard`.
