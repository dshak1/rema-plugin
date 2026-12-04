# Rema for Claude Code

Rema answers from what your team already wrote: issues, review threads, docs and notes. Every passage comes with its
link or file path. The stores it answers from are built on your machine and stay there.

## What you need

Rema itself, installed from https://askrema.com/install (macOS or Linux, or Windows through WSL), and a sign-in with an
approved email. Without it, this plugin does nothing.

## Install

In Claude Code:

```
/plugin install rema --marketplace dshak1/rema-plugin
```

## Try it

- "Why do we pin torch to the pytorch index?"
- "What does the team know about the retry limit on this queue?"
- "Index this project", then ask about a decision in its docs.

## What it runs

One skill, `rema`. It tells Claude how to ask your Rema install (`~/.rema/bin/rema`, run with Claude Code's own shell
tool, so you see and approve each command), how to cite what comes back, and how to say when the team's sources do
not cover a question. The plugin itself has no hooks, no MCP server and no scripts. Your Rema install adds its own
prompt hook and MCP server to Claude Code; this plugin works with or without them.

## What it sends

Answering sends nothing: the lookup works on this machine. The passages become part of your
conversation with Claude.

Rema itself talks to askrema.com for the sign-in only:

- Signed out, asking Rema for the first time opens askrema.com in your browser so you can sign in with your email.
- Signed in, Rema sends your sign-in token about once a day to check that it is still good. On the waitlist, it asks
  about once a day whether your access has opened.

In a project with docs and no store, the hook has Claude ask you once whether to index that project. Nothing is indexed
until you say yes.

On this machine, in `~/.rema`, Rema keeps your email and sign-in token, the time, folder and result of the hook's last
run, the list of stores it may read, and a log of which passages it handed over. The log holds hashes and ids, never
your prompt and never a passage. See https://askrema.com/privacy.

## Troubleshooting

- Nothing happens: run `~/.rema/bin/askrema doctor`. It is read-only and names the fix.
- The `rema` server shows as failed in `/mcp`: Rema is missing or older than its server. Install it again from
  https://askrema.com/install.
- The skill is listed twice: your Rema install added its own copy. They say the same.
- `askrema off` turns the prompt hook off, the plugin's included.

Help: support@askrema.com
