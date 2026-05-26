# dotclaude

Portable Claude Code config: global settings, system prompt, and custom skills.
Drop-in for `~/.claude/` and `~/.agents/` on a new machine.

## Layout

```
dotclaude/
├── install.ts              # cross-platform installer (Node + TypeScript)
├── package.json            # dev deps: tsx, @types/node
├── claude/
│   ├── settings.json       # hooks, MCP servers, enabledPlugins, marketplaces
│   └── CLAUDE.md           # global system prompt (code-indexer rules, etc.)
└── agents/
    ├── .skill-lock.json    # source manifest for GitHub-installed skills
    └── skills/             # 16 skill dirs (hand-authored + pinned GH copies)
```

## Install

Requires **Node.js ≥ 18** (Windows, macOS, Linux).

```sh
git clone https://github.com/noxymon/dotclaude.git
cd dotclaude
npx -y tsx install.ts
```

Or with the package script:

```sh
npm install
npm run setup
```

The installer is idempotent:

- Existing real files at the target are renamed to `<path>.bak.<timestamp>`
- Existing symlinks are replaced
- On Windows, directory links use junctions (no admin required); file
  symlinks fall back to plain copy if permission is denied (enable Developer
  Mode to get true symlinks).

## What's exported

### Hand-authored skills (would be lost without this repo)
- `customer-journey`, `odi-opportunity-scoring`, `outcome-to-features`,
  `prd-skill`, `product-pipeline`, `tuning-skills`, `universal-workflow`,
  `story-point-estimator`, `pict-test-designer`

### Pinned from GitHub (re-fetchable via `.skill-lock.json`, included for reproducibility)
- `architecture-patterns`, `microservices-patterns` (wshobson/agents)
- `kubernetes-specialist`, `golang-pro` (jeffallan/claude-skills)
- `golang-patterns` (affaan-m/everything-claude-code)
- `go-context` (cxuu/golang-skills)
- `find-skills` (vercel-labs/skills)

## What's NOT exported

- Plugins (`~/.claude/plugins/`) — auto-installed via marketplaces in
  `settings.json`. ~157 MB of cache.
- Projects, sessions, todos, tasks, plans, history, caches — local state.
- Project-scoped `.claude/` dirs inside individual repos — they travel with
  their repo.
- `playwright-cli` skill — ships with the Claude Code CLI.

## Notes

- `settings.json` uses `permissions.allow: ["*"]` and `defaultMode:
  bypassPermissions`. Open posture, no API keys — fine for personal use.
- MCP servers expect external tooling: `uvx`, `npx`, and a local Kafka SSE
  endpoint at `http://localhost:8000/sse` (optional).
- Project-level skills referenced by symlinks in `~/.claude/skills/`
  (e.g. `jurnal-debugging-mcp/skills/*`) are intentionally excluded — clone
  that repo separately if needed.
