# Formatting

- Format each file you create or edit: `npx prettier --write <file>`.
- Do not run `npm run format` or otherwise reformat the whole repo unless the user asks. Existing files may not be formatted yet, so `npm run format:check` can report files you did not touch.
- Settings are in `.prettierrc`. Skipped paths are in `.prettierignore`.
- `prettier-plugin-tailwindcss` sorts Tailwind classes, including those inside `cn()` and `cva()`. It reads the theme from `app/globals.css`, so update `tailwindStylesheet` if that file moves.
