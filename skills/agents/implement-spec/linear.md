# Linear

Read each tool schema before calling it.

The parent agent sets every status. Implementer subagents leave Linear alone.

## Load the reference

- Issue ID or issue URL: call `get_issue` with the ID or the identifier from the URL.
- Title: call `list_issues` with `query` set to the title. Apply a team or project filter only if the caller supplied that scope. Follow pagination and prefer exact title matches. If several candidates remain, ask with AskQuestion and show their IDs and projects. If none match, report that. Load the selected issue with `get_issue`.

From `get_issue`, use `title`, `url`, `parentId`, `projectId`, and `status`. Pass `includeRelations: true` when loading a ticket that may have blockers.

A ticket has `parentId`. Its spec is the ancestor whose `parentId` is empty. Walk with `get_issue`.

A spec has an empty `parentId`. Its tickets are `list_issues` with `parentId` set to the spec. Follow `cursor` while `hasNextPage` is true.

A ticket is ready when every issue in its `blockedBy` relations is already integrated in this run. That is the frontier in the steps.

## Load the project context

1. Take the project ID from the resolved spec. When the input is a ticket, use the project of its top-level parent spec. If the spec has no project, report its ID and stop.
2. Open that project's resources with `list_documents` scoped to its `projectId`. Follow pagination as needed and find the exact titles `Glossary`, `Workflow`, and `Decisions`. Read each document in full with `get_document` by ID.
3. Keep the three document bodies in context. Use `Workflow` for tracker actions, `Glossary` for terms, and `Decisions` for applicable decisions. If any document is missing, ambiguous, or unreadable, report the project and document titles and stop. Complete this step before exploring the codebase, editing files, changing Linear statuses, or starting implementation agents.

## Status

Use the Status table in `Workflow`. `save_issue` with `id` and `state`.

| Moment | Issue | Status |
| --- | --- | --- |
| Step 1, spec and tickets are read | Spec | Start work |
| Step 4, an implementer is about to start a ticket | That ticket | Start work |
| Step 9, after verifying the final commit and creating or updating any required PR | Spec and all its tickets | Ready for review |

A run that stops early leaves each issue at the last status set above.
