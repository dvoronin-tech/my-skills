# Workflow

This Linear project is the store for the repo. Glossary, decisions, specs, and tickets live here.

- **Team**: {{TEAM_NAME}} (`{{TEAM_KEY}}`)
- **Project**: {{PROJECT_NAME}} (`{{PROJECT_ID}}`)
- **Project URL**: {{PROJECT_URL}}

Find this store later by listing projects for the team and opening the project named {{PROJECT_NAME}}, then reading the documents titled `Workflow`, `Glossary`, and `Decisions`.

## Domain docs

Before exploring the codebase, read `Glossary` and the decisions in `Decisions` that touch the area. Use the glossary's terms in issue titles and in anything else that names a domain concept. When an output contradicts a decision, say so in that output.

Single project, one glossary, one decisions document. Terms and decisions are added when they are actually resolved.

## Where specs and tickets go

A **spec** is one issue in this project. The issue body is the spec. State `{{STATUS_PUBLISH}}`. Apply the issue labels below.

A **ticket** is a sub-issue of that spec (`parentId` is the spec). Publish blockers first, then the tickets they block, and set `blockedBy` to the blocking issue identifiers. State `{{STATUS_PUBLISH}}`. Apply the issue labels below.

## Issue operations

Use the Linear MCP. Read the tool schema before calling.

- **Create an issue**: `save_issue` with `team` `{{TEAM_NAME}}`, `project` `{{PROJECT_ID}}`, `title`, `description`.
- **Read an issue**: `get_issue`. Comments via `list_comments` with `issueId`.
- **List issues**: `list_issues` with `team` `{{TEAM_NAME}}` and `project` `{{PROJECT_ID}}`.
- **Comment**: `save_comment` with `issueId`.
- **Labels**: `save_issue` `addLabels` / `removeLabels`.
- **Parent**: `save_issue` `parentId`.
- **Blocking**: `save_issue` `blockedBy`. A ticket is unblocked when every blocking issue is `{{STATUS_RESOLVE}}`.

## Status

| Move | Status |
| --- | --- |
| Publish a grill | `{{STATUS_GRILL}}` |
| Publish a spec or ticket | `{{STATUS_PUBLISH}}` |
| Start work | `{{STATUS_START}}` |
| Ready for review | `{{STATUS_REVIEW}}` |
| Resolve | `{{STATUS_RESOLVE}}` |
| Cancel | `{{STATUS_CANCEL}}` |
| Duplicate | `{{STATUS_DUPLICATE}}` |

Set the status with `save_issue` `state`.

## Issue labels

Choose one Type and, when the issue names a component, one Area. Use the issue status to track progress.

| Type | When to use it |
| --- | --- |
| `Bug` | Fix existing behavior that is broken. |
| `Feature` | Add a new capability. |
| `Improvement` | A change to existing behavior that is not a bug. |
| `Chore` | A small update such as copy changes, documentation, or routine maintenance. |

Area labels name the components of this repo. One issue takes the area it mainly affects.

## Role

One role label. A spec or an implementation ticket also takes one Type and, when it applies, one Area.

| Role | When |
| --- | --- |
| `grill` | Open design. The body holds the discussion, then the closed canon. |
| `spec` | Closed canon: Problem, Solution, Implementation, Testing, Out of Scope. |
| `implementation` | One tracer-bullet ticket under a spec. |

`ready-for-spec` is not a role. Put it on a `grill` whose body is ready to become a spec. Keep `grill`.

`ready-for-agent` goes on a published spec and on implementation tickets. It does not replace the role.

## Grill, spec, tickets

Canon lives in the issue description. Do not write a parallel spec file.

- **Add a grill to the backlog.** New issue, no `parentId`, state `{{STATUS_GRILL}}`, label `grill`. No implementation. Discussion comes later.
- **Run a grill.** A separate agent runs `/grill-with-docs` on that issue. The coordinator only relays. When the grill closes, write the canon into the same issue description and add `ready-for-spec`. The issue stays top-level. A sub-issue is hidden on the board.
- **Publish a spec.** `/to-spec` turns that body into a spec: state `{{STATUS_PUBLISH}}`, label `spec`, plus Type, Area, and `ready-for-agent`. Drop `grill` and `ready-for-spec`. The spec stays top-level. Do not close it when tickets are cut.
- **Cut tickets.** `/to-tickets` creates one child per slice. `parentId` is the spec. State `{{STATUS_PUBLISH}}`. Labels: `implementation`, Type, Area, `ready-for-agent`. Set `blockedBy`. Publish blockers first. Do not change the spec body.
- **Any other new issue** is top-level, state `{{STATUS_PUBLISH}}`, unless the user said backlog or named a parent. Do not patch an existing issue unless the user asked to update that issue.

Write issue text in the language the user uses with the agent. Technical names stay as in the code.

Code and pull requests only when the user explicitly asks to implement.

## Triage labels

| Role | Label |
| --- | --- |
| needs-triage | `needs-triage` |
| needs-info | `needs-info` |
| ready-for-agent | `ready-for-agent` |
| ready-for-human | `ready-for-human` |
| ready-for-spec | `ready-for-spec` |
| wontfix | `wontfix` |
