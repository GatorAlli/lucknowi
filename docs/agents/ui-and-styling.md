# UI and styling

- Tailwind 4 is configured in CSS. Put theme tokens in `@theme` in `app/globals.css`. Do not add a `tailwind.config.*` file.
- Skills: `modern-web-guidance` for platform features, `frontend-design` for visual direction, `tailwind-v4` for class and CSS conventions.
- `tailwind-v4` was written for the Mastra repo. Ignore its notes about "playground packages" and check this project's installed version with `npm ls tailwindcss`.
- `cn` and `cva` are listed in the Prettier settings, but neither is installed.

## The `tailwind-4-docs` skill

It needs a local copy of the Tailwind documentation, which has not been downloaded. The documentation is source-available, not open source, so ask the user to accept its license before running:

```sh
python3 .agents/skills/tailwind-4-docs/scripts/sync_tailwind_docs.py --accept-docs-license
```

Keep that copy out of Git: add `.agents/skills/tailwind-4-docs/references/docs/` and `docs-index.tsx` to `.gitignore` first. If the user declines, use the skill's `references/gotchas.md` and the [online docs](https://tailwindcss.com/docs).
