@AGENTS.md

See [AGENTS.md](./AGENTS.md) for shared rules and the link to the project file tree.

## Claude Code notes

- The [PostToolUse hook](.claude/hooks/format.mjs) runs Prettier after Edit, Write, and MultiEdit. It quietly skips unsupported files and formatter errors.
- Claude Code discovers project skills through symlinks in `.claude/skills/` that point to `.agents/skills/`.
