#!/usr/bin/env node
import {
  cpSync,
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  renameSync,
  statSync,
  symlinkSync,
  unlinkSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { homedir, platform } from "node:os";
import { fileURLToPath } from "node:url";

const REPO_DIR = dirname(fileURLToPath(import.meta.url));
const HOME = homedir();
const IS_WIN = platform() === "win32";
const STAMP = new Date().toISOString().replace(/[:.]/g, "-");

type LinkType = "file" | "dir";

function isSymlink(p: string): boolean {
  try {
    return lstatSync(p).isSymbolicLink();
  } catch {
    return false;
  }
}

function backup(dst: string): void {
  if (isSymlink(dst)) {
    unlinkSync(dst);
    return;
  }
  if (!existsSync(dst)) return;
  const bak = `${dst}.bak.${STAMP}`;
  renameSync(dst, bak);
  console.log(`  backup: ${dst} -> ${bak}`);
}

function link(src: string, dst: string, type: LinkType): void {
  mkdirSync(dirname(dst), { recursive: true });
  backup(dst);
  const symType: "file" | "dir" | "junction" = IS_WIN
    ? type === "dir"
      ? "junction"
      : "file"
    : "file";
  try {
    symlinkSync(src, dst, symType);
    console.log(`  link  : ${dst} -> ${src}`);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EPERM" || code === "ENOSYS" || code === "EACCES") {
      console.log(`  copy  : ${dst}  (symlink failed: ${code})`);
      if (type === "dir") cpSync(src, dst, { recursive: true });
      else copyFileSync(src, dst);
    } else {
      throw err;
    }
  }
}

function listSkillDirs(root: string): string[] {
  return readdirSync(root).filter((name) => {
    try {
      return statSync(join(root, name)).isDirectory();
    } catch {
      return false;
    }
  });
}

console.log(`dotclaude installer  (platform=${platform()})`);
console.log(`repo: ${REPO_DIR}`);
console.log(`home: ${HOME}\n`);

console.log("==> ~/.claude/settings.json");
link(
  join(REPO_DIR, "claude", "settings.json"),
  join(HOME, ".claude", "settings.json"),
  "file"
);

console.log("==> ~/.claude/CLAUDE.md");
link(
  join(REPO_DIR, "claude", "CLAUDE.md"),
  join(HOME, ".claude", "CLAUDE.md"),
  "file"
);

console.log("==> ~/.agents/.skill-lock.json");
link(
  join(REPO_DIR, "agents", ".skill-lock.json"),
  join(HOME, ".agents", ".skill-lock.json"),
  "file"
);

const repoSkills = join(REPO_DIR, "agents", "skills");
const homeAgentsSkills = join(HOME, ".agents", "skills");
mkdirSync(homeAgentsSkills, { recursive: true });

const skills = listSkillDirs(repoSkills);
console.log(`==> ~/.agents/skills/* (${skills.length} skills)`);
for (const name of skills) {
  link(join(repoSkills, name), join(homeAgentsSkills, name), "dir");
}

const homeClaudeSkills = join(HOME, ".claude", "skills");
mkdirSync(homeClaudeSkills, { recursive: true });
console.log("==> ~/.claude/skills/* -> ~/.agents/skills/*");
for (const name of skills) {
  link(join(homeAgentsSkills, name), join(homeClaudeSkills, name), "dir");
}

console.log(`
==> Done.

Next steps:
  1. Plugins: marketplaces declared in settings.json auto-install on next
     'claude' launch. No action needed.
  2. MCP runtimes: ensure 'uvx' (https://docs.astral.sh/uv/) and 'npx' are
     installed. mcp-kafka expects local SSE at http://localhost:8000/sse.
  3. Verify: launch 'claude' and confirm custom skills appear.

Windows notes:
  - Directory links use junctions (no admin required).
  - File symlinks may require Developer Mode or admin; installer falls back
    to plain copy when symlink permission is denied.
`);
