# Lucknowi

Lucknowi is a single-page website for an Indian and Pakistani restaurant in Dhaka. It uses React, TypeScript, Next.js App Router, and Tailwind CSS v4.

## Working agreements

1. Run `npx prettier --write <file>` immediately after creating or editing each file. Claude Code does this through its hook. All other agents run it manually.
2. Update [Project file structure](#project-file-structure) in the same change whenever you add, remove, rename, or repurpose a file or folder.
3. Treat `AGENTS.md` as canonical. `CLAUDE.md` imports the shared instructions. Keep shared content here or in linked guides.
4. If anything is even remotely unclear, ask the user before acting.
5. Follow Conventional Commits using the `conventional-commit` skill.
6. Update the stack above when adding technologies such as a database, Drizzle, or Better Auth.

## Skills

| Name                  | Source                                                                                  | When to use it                                                      |
| --------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `modern-web-guidance` | [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Browser APIs, accessibility, responsive UI, and performance         |
| `frontend-design`     | [vercel-labs/agent-eval](https://github.com/vercel-labs/agent-eval)                     | Designing or refining pages and components                          |
| `tailwind-v4`         | [mastra-ai/mastra](https://github.com/mastra-ai/mastra)                                 | Tailwind CSS v4 utility and theme conventions                       |
| `tailwind-4-docs`     | [Lombiq/Tailwind-Agent-Skills](https://github.com/lombiq/tailwind-agent-skills)         | Looking up Tailwind v4 syntax, configuration, and gotchas           |
| `conventional-commit` | [github/awesome-copilot](https://github.com/github/awesome-copilot)                     | Writing commit messages                                             |
| `create-readme`       | [github/awesome-copilot](https://github.com/github/awesome-copilot)                     | Creating or substantially updating a README                         |
| `postgres-drizzle`    | [ccheney/robust-skills](https://github.com/ccheney/robust-skills)                       | Working on PostgreSQL schemas, queries, and migrations with Drizzle |
| `seo-audit`           | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)       | Auditing crawlability, indexing, metadata, and local SEO            |
| `programmatic-seo`    | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)       | Planning search landing pages built from structured data            |

## Commands

| Command                | Purpose                                         |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Start the Next.js development server            |
| `npm run build`        | Create a production build                       |
| `npm run start`        | Serve the production build                      |
| `npm run lint`         | Run ESLint                                      |
| `npm run format`       | Format the repository when the user requests it |
| `npm run format:check` | Check formatting without writing                |
| `npm test`             | No test script is configured yet                |

## Project file structure

Consult [the project file tree](docs/agents/files-structure.md) when you need to locate files. Update it in the same change whenever a file or folder is added, removed, renamed, or repurposed.

## Architecture notes

- `app/layout.tsx` loads fonts, metadata, and global styles. `app/page.tsx` composes the homepage sections from `components/`.
- `lib/site.ts` holds restaurant details, menu data, and featured dishes. Public photos and logos live under `public/`.
- The guided contact form and its server action share the flow in `components/contact/flow.ts`. The action validates requests, logs them on the server, and returns a reference number. Delivery is pending.

## Task-specific guides

| Task                                           | Guide                                              |
| ---------------------------------------------- | -------------------------------------------------- |
| Work on UI, typography, or theme tokens        | [UI and styling](docs/agents/ui-and-styling.md)    |
| Format a file or change Prettier configuration | [Formatting](docs/agents/formatting.md)            |
| Add or update a project skill                  | [Skills](docs/agents/skills.md)                    |
| Prepare a commit message                       | [Commits](docs/agents/commits.md)                  |
| Update the project tree or agent docs          | [Documentation upkeep](docs/agents/docs-upkeep.md) |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
