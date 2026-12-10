# Rema for Claude Code

Rema answers from what your team already wrote: issues, review threads, docs and notes. Every passage comes with its
link or file path and who shared it.

## What you need

An askrema.com account on a team. Your team's sources reach Rema when someone shares them with `rema team push`
(Rema from https://askrema.com/install). Until then the plugin answers that the team has no shared sources.

## Install

In Claude Code:

```
/plugin install rema --marketplace dshak1/rema-plugin
```

The first question asks you to sign in to askrema.com in your browser. Claude Code keeps the sign-in.

## Try it

- "Why do we pin torch to the pytorch index?"
- "What does the team know about the retry limit on this queue?"

## What it runs

One skill, `rema`, and one MCP server, `rema`, at https://askrema.com/api/mcp. The server has three read-only tools:
`ask`, `search` and `why`. The skill tells Claude to use only these tools, how to cite what comes back, and how to say
when the team's sources do not cover a question. The plugin has no hooks and no scripts, and runs nothing on your
machine.

## What it sends

Each question goes to askrema.com with your sign-in token. The server searches only the passages your team shared
and returns them with their sources; they become part of your conversation with Claude. Nothing on your machine is
read. See https://askrema.com/privacy.

## Troubleshooting

- Claude has no `rema` tools: run `/mcp` and sign in to `rema`.
- "The team has no shared sources": run `rema team push` in a project with a Rema store, or ask a teammate to.
- "The team store is switched off or unreachable": the server could not read the store. Nothing was searched.

Help: support@askrema.com
