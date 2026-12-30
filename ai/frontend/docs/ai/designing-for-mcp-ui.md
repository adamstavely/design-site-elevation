::: hero
eyebrow: AI guideline · Kinds of AI
title: Designing for MCP UI
description: MCP, the Model Context Protocol, lets an AI assistant use other tools. Some bring a small interface into the chat.
spot: ai/designing-for-mcp-ui
reading-time: auto
:::

::: key-points
- Say which tool is asking
- Show what will be sent before it goes
- Never ask for a password in the chat
:::

## Anatomy of a tool in a chat

::: annotated A tool in a chat
<ToolInChat />

1. Who’s asking: The tool’s name and icon, set by the app, not the tool
2. What it gets: In plain words. Show it before anything is sent[^mtool]
3. The small interface: One job. It uses the app’s colors, type and spacing
4. The same thing in words: So it’s still there when the card isn’t, and screen readers get it
:::

## Who does what

Three parts. The app sits in the middle and keeps people in charge.[^march]

::: flow Who does what
- {user} A person | Asks, checks and decides
- {messages-square} The app, or host | Runs the chat. Shows every request and asks first
- {server} A tool, or MCP server | Looks things up and takes action
:::

| It can offer | What it is | What people see |
| --- | --- | --- |
| Tools | Things it can do, like “Find a seat” | A line saying which tool was used |
| Resources | Things to read, like a file or a record | A link to the source |
| Prompts | Ready-made requests | A short menu to pick from |
| Apps | A small interface for a tool | A card in the chat |

## Ask before using a tool

People should be able to say no to any of them.[^mtool]

::: do
<ExampleCard title="Let Rail booking hold seat 6A?" text="It gets your name and the train." :actions="['Hold it', 'No']" />

Name the tool and what it will get.
:::
::: dont
<ExampleCard title="Allow tool call?" code="seat_hold({&quot;id&quot;:4471})" :actions="['Allow']" />

Show the code and hope.
:::

## Inside the card

A small app runs in its own locked box, so it can’t reach the rest of the page.[^mapps]

::: cards 3 tiles
### One job {target}
If it needs tabs or a menu, link to the full site

### No scrolling inside {move-vertical}
It grows with what’s in it, up to one screen

### Follows the theme {sun-moon}
Light and dark, from the app’s own tokens

### Works by keyboard {keyboard}
Tab goes in and comes back out

### Says when it’s busy {loader-circle}
A line of text, not only a spinner

### Survives a reload {refresh-cw}
Shows the last result, not an empty box
:::

## What a tool can ask for in the chat

The rules are strict: no passwords or card numbers in a chat form.[^melic]

| Information | In a chat form | On the tool’s own website |
| --- | --- | --- |
| Dates, sizes, choices | :check[Yes] | Not needed |
| Name and contact details | :check[With a clear reason] | Fine too |
| Passwords and access keys | :cross[Never] | :check[Always] |
| Card details | :cross[Never] | :check[Always] |

::: info Always offer a way out
Every form needs a “No thanks” as easy to find as “Send”, and the chat carries on without it.
:::

## Before you ship

::: checklist Designing for MCP UI checklist
- [ ] The tool is named every time
- [ ] People see what will be sent
- [ ] No passwords or cards in the chat
- [ ] “No” is as easy as “Yes”
- [ ] The result is in words too
- [ ] The card works by keyboard
:::

## Sources

::: related aside
- /ai/designing-for-agentic-experiences
- [AI components](app:/ai/components) {ai/ai-components}: Parts for chats, prompts and answers.
- [Forms](/components/forms) {foundations/component-composition}: Fields, labels and errors.
- /ai/safe-exploration
:::

[^mtool]: Model Context Protocol, "Specification: Tools".
  https://modelcontextprotocol.io/specification/2026-07-28/server/tools
  {accessed 2026-12-29}
[^march]: Model Context Protocol, "Architecture overview".
  https://modelcontextprotocol.io/docs/learn/architecture
  {accessed 2026-12-29}
[^mapps]: Model Context Protocol, "MCP Apps".
  https://modelcontextprotocol.io/extensions/apps/overview
  {accessed 2026-12-29}
[^melic]: Model Context Protocol, "Specification: Elicitation".
  https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation
  {accessed 2026-12-29}
