# Linear

The `Workflow` document is the contract. Read it before the first write. Read each tool schema before calling it.

## Load the bug issue

The user passes an identifier (`DVO-203`), an issue URL, or a title.

- An identifier, or the identifier in an issue URL (the segment after `/issue/`): `get_issue`.
- A title: `list_issues` with the team and project from `Workflow`, `query` set to the title. One match: use it. Several: ask with AskQuestion. None: stop.

From `get_issue`, use `title`, `url`, `description`, `labels`, and `status`.

This skill expects a **bug ticket** (usually label `Bug` or role `implementation`). If the match is an open spec or a grill, stop and tell the user to pass a bug ticket id instead.

## Status

Use the Status table in `Workflow`. `save_issue` with `id` and `state`.

| Moment | Status |
| --- | --- |
| About to edit product code or tests for this bug | Start work |
| Code review of this run is finished | Ready for review |

A run that stops before code review leaves the status at Start work.

Do not set Resolve/Done in this skill unless the user explicitly asked to close the ticket after merge.