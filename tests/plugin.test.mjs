// The manifest declares the hosted MCP server, and the skill names only that server's tools.
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const manifest = JSON.parse(readFileSync(new URL("../plugins/rema/.claude-plugin/plugin.json", import.meta.url), "utf8"))
const skill = readFileSync(new URL("../plugins/rema/skills/rema/SKILL.md", import.meta.url), "utf8")
const readme = readFileSync(new URL("../plugins/rema/README.md", import.meta.url), "utf8")

test("manifest declares one http MCP server at askrema.com", () => {
  assert.deepEqual(Object.keys(manifest.mcpServers), ["rema"])
  assert.deepEqual(manifest.mcpServers.rema, { type: "http", url: manifest.homepage + "/api/mcp" })
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/)
})

test("skill has frontmatter and names only ask, search and why", () => {
  assert.match(skill, /^---\nname: rema\ndescription: .+\n---\n/)
  const tools = new Set([...skill.matchAll(/^\| `(\w+)` \|/gm)].map((m) => m[1]))
  assert.deepEqual([...tools].sort(), ["ask", "search", "why"])
  for (const local of ["~/.rema", "askrema doctor", "askrema off", "bin/rema"]) assert.ok(!skill.includes(local), local)
})

test("no em dashes and no claim that lookups stay on this machine", () => {
  for (const [name, text] of [["SKILL.md", skill], ["README.md", readme], ["plugin.json", JSON.stringify(manifest)]]) {
    assert.ok(!text.includes("—"), name)
  }
  assert.ok(!/lookup works on this machine/i.test(readme))
})

test("live server answers MCP discovery (set REMA_LIVE=1)", { skip: process.env.REMA_LIVE !== "1" }, async () => {
  const response = await fetch(manifest.mcpServers.rema.url, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" })
  assert.equal(response.status, 401)
  assert.match(response.headers.get("www-authenticate") ?? "", /resource_metadata=/)
})
