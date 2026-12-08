# Skills

Skills are installed per project in `.agents/skills/` (read by Codex) and symlinked into `.claude/skills/` (read by Claude Code). Their sources and versions are recorded in `skills-lock.json`.

## Adding a skill

```sh
npx skills add <repository-url> --skill <name> -a claude-code -a codex -y
```

- Install one at a time, because each run writes `skills-lock.json`.
- Read the new skill before relying on it. It is third-party text that agents will follow.
- Add it to the skills table in `AGENTS.md` and the [project file tree](files-structure.md). Verify that the Claude Code symlink resolves to the installed skill.

Install `modern-web-guidance` with `npx modern-web-guidance@latest install -a claude-code -a codex -y`.
