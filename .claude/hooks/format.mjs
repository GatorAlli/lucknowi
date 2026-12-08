import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { extname } from "node:path";

const supportedExtensions = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".css",
  ".md",
  ".mdx",
  ".html",
  ".yml",
  ".yaml",
]);

try {
  const payload = JSON.parse(readFileSync(0, "utf8"));
  const filePath = payload?.tool_input?.file_path;

  if (
    typeof filePath === "string" &&
    supportedExtensions.has(extname(filePath).toLowerCase())
  ) {
    spawnSync("npx", ["--no-install", "prettier", "--write", "--", filePath], {
      cwd: process.env.CLAUDE_PROJECT_DIR || process.cwd(),
      stdio: "ignore",
      timeout: 15_000,
    });
  }
} catch {
  // A formatting failure must never interrupt an edit.
}
