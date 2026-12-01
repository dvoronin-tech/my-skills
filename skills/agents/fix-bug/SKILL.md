---
name: fix-bug
description: Fix a bug from the configured issue store with Linear status tracking and independent regression coverage. Use when asked to repair a specific bug ticket (e.g. DVO-203) or a bug report with regression tests.
disable-model-invocation: true
---

# Fix a bug with independent regression coverage

The primary agent owns the product fix, issue status, and final verification. A separate subagent owns the regression test. `/setup-workflow` chose the store.

Finish when the fix and the test are in the working tree, the linked issue is **In Review** (or the store equivalent), and the test demonstrably fails before the fix and passes with it.

## 1. Resolve the store

Local docs is configured when `docs/agents/issue-tracker.md` exists.

Linear is configured when the Linear project named after this repo's directory has a document titled `Workflow`. `list_teams`, then `list_projects`, then `list_documents` with that project's id. Read each tool schema before calling. A failed or unauthenticated call means Linear is unavailable.

| What you found | Do |
| --- | --- |
| Local file only | Read [local.md](local.md) and follow it. |
| `Workflow` only | Read [linear.md](linear.md) and follow it. |
| Both | Ask which store with AskQuestion. Options: Linear, Local docs. Then follow that file. |
| Neither | Stop. Tell the user to run `/setup-workflow`. |

Done when the bug issue is loaded from the store the user named (identifier, URL, path, or title).

## 2. Load the bug issue

Follow the store file. State the issue title before any product edit.

The user normally passes a Linear identifier (`DVO-203`), issue URL, local ticket path, or title. If only free text is given and no issue exists, stop and ask for an issue id or create a bug ticket first per project workflow.

This skill fixes **one ticket**. It does not implement a whole spec or sibling tickets unless the user names additional ids.

## 3. Start work (status)

Follow the store file **before** changing product code or tests.

On Linear: `save_issue` with `state` = **Start work** from the Status table in `Workflow` (typically `In Progress`).

On local markdown: set the ticket file's `Status:` to **In Progress** before editing.

If the run stops before code review, leave the issue at Start work.

## 4. Fix

Capture the pre-fix state before editing, including existing changes relevant to reproducing the bug. Use the issue body as the brief; add reproduction steps, inputs, observed behavior, and expected behavior only when the issue is thin.

Reproduce the issue as far as the environment permits and implement the product fix.

## 5. Regression test (independent)

Before final review, start a fresh test subagent without inherited conversation. Give it an isolated checkout of the pre-fix state, the bug brief, and the applicable repository instructions or their locations. Keep the product diff and the primary agent's implementation notes out of its context. Pass the isolated path explicitly and direct it to work there.

Ask it to choose an existing test level that reproduces the failure through an observable interface, derive expected results from the report or product contract, and change only tests and necessary test fixtures. Have it run the focused test against the pre-fix state and return its test changes, the command, and the relevant failure. The failure must show the reported behavior. A setup, compilation, or unrelated failure is insufficient evidence.

## 6. Apply and verify

Apply the independently written test to the fixed tree and run the same command. If it fails on the fixed tree, investigate the product fix first. If the test needs changes, send the test author observable failure details and let that agent revise it and recheck the pre-fix failure. Keep test expectations independent of the fix.

Review the fix and test together through the repository's normal review process and run the relevant checks.

If independent delegation is unavailable, surface that blocker rather than treating a self-authored test as satisfying the workflow.

## 7. Close out

Follow the store file. Set **Ready for review** only after code review of this run is done (`In Review` on Linear).

Report the issue identifier, title, URL or path, final status, the pre-fix failure, and post-fix pass, along with any verification you could not perform.