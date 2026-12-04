#!/bin/sh
# Rema's prompt hook, for a machine where the Rema install did not add its own. It runs the hook that install left in
# ~/.rema (no network on this path) and never blocks a prompt: with no Rema, with Rema turned off (askrema off), or with
# the same hook already in a settings file of this session, it says nothing.
REMA="${REMA_HOME:-$HOME/.rema}"
[ -x "$REMA/bin/rema-hook" ] || exit 0
grep -Eq '"off": *true' "$REMA/install.json" 2>/dev/null && exit 0
# The install writes its hook in two shapes: with its full path (single-quoted when the path needs it), or, in a hook
# committed to a repo, with the variable in JSON-escaped double quotes. An entry for another install does not count.
for file in "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/settings.json" "${CLAUDE_PROJECT_DIR:-.}/.claude/settings.json" "${CLAUDE_PROJECT_DIR:-.}/.claude/settings.local.json"; do
  [ -r "$file" ] || continue
  grep -qF -e "$REMA/bin/rema-hook || true" -e "$REMA/bin/rema-hook' || true" -e '${REMA_HOME:-$HOME/.rema}/bin/rema-hook\" || true' "$file" && exit 0
done
"$REMA/bin/rema-hook" || true
