# Issue tracker: Local Markdown

Issues and specs for this repo live as markdown files in `.scratch/`. The same moves as a Linear workflow: grill, spec, tickets. There is no board, so nothing is hidden for being nested.

## Files

- One feature per directory: `.scratch/<feature-slug>/`
- A grill is `.scratch/<feature-slug>/grill.md`. It is not nested under a spec.
- The spec is `.scratch/<feature-slug>/spec.md`
- Implementation tickets are one file per ticket at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`, never a single combined tickets file
- Each file starts with `Status:` and `Role:` lines. Ticket files also have `Blocked by:` naming other ticket files. See `triage-labels.md` for label strings.
- Comments append under `## Comments`

## Moves

Canon lives in the file. Do not keep a second copy.

- **Add a grill.** Create `grill.md` with `Status: Backlog` and `Role: grill`. No implementation yet.
- **Run a grill.** A separate agent runs `/grill-with-docs` on that file. When it closes, write the canon into the same file and set `Label: ready-for-spec`. Keep `Role: grill`.
- **Publish a spec.** `/to-spec` writes `spec.md`: `Status: Todo`, `Role: spec`, `Label: ready-for-agent`. The grill file stays as the log. Do not delete the spec when tickets are cut.
- **Cut tickets.** `/to-tickets` writes one issue file per slice. `Status: Todo`, `Role: implementation`, `Label: ready-for-agent`. `Blocked by:` lists the tickets that must be Done first. Publish blockers first. Do not rewrite `spec.md`.
- **Any other new issue** is its own file with `Status: Todo`, unless the user said backlog.

Write the body in the language the user uses with the agent. Technical names stay as in the code.

Code and pull requests only when the user explicitly asks to implement.

## When a skill says "publish to the issue tracker"

Create the file the move names, creating the directory if needed.

## When a skill says "fetch the relevant ticket"

Read the file at the referenced path. The user will normally pass the path or the issue number directly.
