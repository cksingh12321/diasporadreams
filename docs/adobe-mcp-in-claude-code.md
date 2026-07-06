# Using the Adobe MCP in Claude Code

The Adobe creativity tools (Adobe Stock, generative fill/expand, image editing,
Express/Firefly, document + video tools) are exposed as a remote MCP server.
You can use the same server in Claude Code as in Cowork.

Server URL: `https://adobe-creativity.adobe.io/mcp` (HTTP transport, OAuth)

## Option A — Reuse your Claude account connection (easiest)

MCP connectors added under your Claude.ai account are available in Claude Code
automatically when you're signed in with that same account.

1. Open Claude Code, signed in with the same Claude account used in Cowork.
2. Run `/mcp`.
3. Find **Adobe** in the list (it may be under a "Show unused connectors" row).
4. Authenticate if prompted.

If `/mcp` doesn't show it, run `/status` to confirm you're logged in with your
Claude.ai subscription (not an `ANTHROPIC_API_KEY`), then `/login` and retry.

## Option B — Add the server manually

From the project folder:

```bash
# user scope = available in all your projects
claude mcp add --transport http adobe https://adobe-creativity.adobe.io/mcp --scope user

# or local scope = only this repo
# claude mcp add --transport http adobe https://adobe-creativity.adobe.io/mcp --scope local
```

Then authenticate:

```bash
claude          # launch in the project
/mcp            # complete Adobe sign-in in the browser
```

Verify:

```bash
claude mcp list
claude mcp get adobe
```

Tips:
- If the browser doesn't open, copy the printed URL manually.
- If the redirect fails after login, paste the full callback URL from the
  browser back into the Claude Code prompt.
- Remove later with `claude mcp remove adobe`.

## Why do this in Claude Code

Code runs on your Mac with network access to your Turso database, so you can
chain the whole pipeline in one place:

1. License (Adobe Stock) or edit/expand an image via Adobe MCP.
2. Save it into `public/uploads/`.
3. Set `hero_image_url` to `/uploads/<file>`.
4. Insert the article into the DB with your existing `scripts/publish-*.mjs`.

Cowork can't reach the database for step 4; Code can.
