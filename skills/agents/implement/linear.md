# Linear

Read each tool schema before calling it.

## Load the reference

- Issue ID or issue URL: call `get_issue` with the ID or the identifier from the URL.
- Title: call `list_issues` with `query` set to the title. Apply a team or project filter only if the caller supplied that scope. Follow pagination and prefer exact title matches. If several candidates remain, ask with AskQuestion and show their IDs and projects. If none match, report that. Load the selected issue with `get_issue`.

From `get_issue`, use `title`, `url`, `parentId`, `projectId`, and `status`.

A ticket has `parentId`. Its spec is the ancestor whose `parentId` is empty. Walk with `get_issue`.

A spec has an empty `parentId`. Its child tickets are `list_issues` with `parentId` set to the spec. Follow `cursor` while `hasNextPage` is true.

## Load the project context

1. Take the project ID from the resolved spec. When the input is a ticket, use the project of its top-level parent spec. If the spec has no project, report its ID and stop.
2. Open that project's resources with `list_documents` scoped to its `projectId`. Follow pagination as needed and find the exact titles `Glossary`, `Workflow`, and `Decisions`. Read each document in full with `get_document` by ID.
3. Keep the three document bodies in context. Use `Workflow` for tracker actions, `Glossary` for terms, and `Decisions` for applicable decisions. If any document is missing, ambiguous, or unreadable, report the project and document titles and stop. Complete this step before exploring the codebase, editing files, changing Linear statuses, or starting implementation agents.

## Confirm a spec

Removal question, asked only after the user chooses Implement the spec and the spec has child tickets:

> Cancel the child tickets after this spec is implemented?

Options: Cancel them, Keep them.

## Status

Use the Status table in `Workflow`. `save_issue` with `id` and `state`.

| Moment | Status |
| --- | --- |
| About to edit this issue | Start work |
| Code review of this run is finished | Ready for review |

A run that stops before code review leaves the status at Start work.

## Cancel children

When the user chose Cancel them, set each child ticket's `state` to the Cancel status from `Workflow` after code review. Report each identifier. Linear tools have no issue delete; Cancel is how a child ticket is removed.
