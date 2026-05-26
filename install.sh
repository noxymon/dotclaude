#!/usr/bin/env bash
# Install dotclaude into ~/.claude and ~/.agents via symlinks.
# Safe: existing files are backed up to <path>.bak.<timestamp> before linking.

set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TS="$(date +%Y%m%d-%H%M%S)"

backup_and_link() {
  local src="$1" dst="$2"
  if [ -L "$dst" ]; then
    rm "$dst"
  elif [ -e "$dst" ]; then
    mv "$dst" "${dst}.bak.${TS}"
    echo "  backup: ${dst} -> ${dst}.bak.${TS}"
  fi
  mkdir -p "$(dirname "$dst")"
  ln -s "$src" "$dst"
  echo "  link  : $dst -> $src"
}

echo "==> Linking ~/.claude/settings.json"
backup_and_link "$REPO_DIR/claude/settings.json" "$HOME/.claude/settings.json"

echo "==> Linking ~/.claude/CLAUDE.md"
backup_and_link "$REPO_DIR/claude/CLAUDE.md" "$HOME/.claude/CLAUDE.md"

echo "==> Linking ~/.agents/.skill-lock.json"
backup_and_link "$REPO_DIR/agents/.skill-lock.json" "$HOME/.agents/.skill-lock.json"

echo "==> Linking ~/.agents/skills/* (individual skill dirs)"
mkdir -p "$HOME/.agents/skills"
for skill_dir in "$REPO_DIR"/agents/skills/*/; do
  name="$(basename "$skill_dir")"
  backup_and_link "${skill_dir%/}" "$HOME/.agents/skills/$name"
done

echo "==> Recreating ~/.claude/skills symlinks -> ~/.agents/skills/*"
mkdir -p "$HOME/.claude/skills"
for skill_dir in "$HOME"/.agents/skills/*/; do
  name="$(basename "$skill_dir")"
  link_path="$HOME/.claude/skills/$name"
  if [ -L "$link_path" ]; then rm "$link_path"; fi
  if [ -e "$link_path" ]; then
    mv "$link_path" "${link_path}.bak.${TS}"
    echo "  backup: ${link_path} -> ${link_path}.bak.${TS}"
  fi
  ln -s "$HOME/.agents/skills/$name" "$link_path"
  echo "  link  : $link_path -> $HOME/.agents/skills/$name"
done

cat <<'EOF'

==> Done.

Next steps (manual):
  1. Plugins: marketplaces declared in settings.json (extraKnownMarketplaces +
     enabledPlugins) auto-install on next `claude` launch. No action needed.
  2. MCP servers: ensure `uvx` (https://docs.astral.sh/uv/) is installed for
     serena-server, and `npx` for sequential-thinking. mcp-kafka expects a local
     SSE endpoint at http://localhost:8000/sse.
  3. Verify: `claude` -> `/skill` -> confirm custom skills are listed.

To uninstall: remove the symlinks under ~/.claude and ~/.agents, then restore
any *.bak.<timestamp> files you wish to keep.
EOF
