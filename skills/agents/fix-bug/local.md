# Local docs

Follow `docs/agents/issue-tracker.md`.

## Load the bug issue

The user passes a path, an issue number, or a feature slug and ticket file under `.scratch/<feature-slug>/issues/`.

Read the file the tracker names. When several files match, ask which one with AskQuestion.

## Status

Edit the ticket file's front `Status:` line:

| Moment | `Status:` |
| --- | --- |
| About to edit product code or tests | `In Progress` |
| Code review of this run is finished | `In Review` |

A run that stops before code review leaves `Status: In Progress`.

## Close out

Do not delete the ticket file. Report path, title, and final `Status:`.