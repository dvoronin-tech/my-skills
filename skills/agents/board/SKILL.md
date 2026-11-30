---
name: board
description: Run the issue board set up by setup-workflow. Use when the user says grill, add a grill to the backlog, ready-for-spec, to-spec, to-tickets, or asks where specs and tickets live. Covers Linear and local markdown.
---

# Board

The store was chosen by `/setup-workflow`. Read it before writing anything.

- **Linear**: project document titled `Workflow`, plus `Glossary` and `Decisions`.
- **Local**: `docs/agents/issue-tracker.md`. Same moves, files under `.scratch/`.

Canon lives in the grill or spec itself. Do not keep a second copy in a file.

## Words

- **Add a grill to the backlog.** New grill, not a discussion yet. Linear: top-level issue, state Backlog, label `grill`, no parent. Local: `.scratch/<slug>/grill.md` with `Status: Backlog` and `Role: grill`.
- **Run a grill.** A separate agent runs `/grill-with-docs` on that grill. The coordinator only relays questions and answers. It does not ask its own round.
- **ready-for-spec.** The grill is closed. Write the canon into that same grill and add `ready-for-spec`. Keep `grill`. Linear: the issue stays top-level, or the board hides it.
- **Publish a spec.** `/to-spec`. State Todo, role `spec`, label `ready-for-agent`. Drop `grill` and `ready-for-spec`. Top-level. Do not close the spec when tickets are cut.
- **Cut tickets.** `/to-tickets`. One child per slice. `parentId` is the spec (local: files under `issues/` with `Blocked by`). Role `implementation`, `ready-for-agent`, state Todo. Publish blockers first. Do not change the spec body.
- **Any other new issue** is top-level Todo, unless the user said backlog or named a parent. Do not patch an existing issue unless they asked to update that one.

## Labels

One role: `grill`, `spec`, or `implementation`. One type: `Bug`, `Feature`, `Improvement`, or `Chore`. One area when the issue names a component. `ready-for-spec` and `ready-for-agent` are not roles.

## After a write

On Linear, re-read the issue: parent, status, labels, `blockedBy`. A ticket is unblocked when every blocker is Done.

Write issue text in the language the user uses. Technical names stay as in the code.

Code and pull requests only when the user explicitly asks to implement.
