#!/bin/sh
# Starts the local, read-only MCP server (ask, search, why) of the Rema install on this machine, in the session's project.
REMA="${REMA_HOME:-$HOME/.rema}"
if [ ! -x "$REMA/bin/rema" ]; then
  echo "Rema is not installed on this machine. Install it from https://askrema.com/install, then start a new session." >&2
  exit 1
fi
if [ ! -f "$REMA/app/rema/mcp.py" ]; then
  echo "This Rema is older than its MCP server. Update it from https://askrema.com/install, then start a new session." >&2
  exit 1
fi
exec "$REMA/bin/rema" mcp --cwd "${CLAUDE_PROJECT_DIR:-.}"
