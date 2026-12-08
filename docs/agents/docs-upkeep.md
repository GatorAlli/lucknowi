# Maintaining the agent docs

- Keep task-specific instructions in `docs/agents/` and link each guide from `AGENTS.md`.
- Check the [project file tree](files-structure.md) against `git ls-files --cached --others --exclude-standard` so the tree also covers newly added files before staging. Give each file and directory a short purpose comment.
- Omit generated build and local environment artifacts such as `node_modules`, `.next`, `.env*`, `*.tsbuildinfo`, and `next-env.d.ts`. Include tracked assets, dependency locks, and installed skill files.
- Keep the Next.js agent blocks verbatim at the bottom of `AGENTS.md`. Place hand-written content above them.
