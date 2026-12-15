---
name: update-skills
description: Update or add personal agent skills in Denis's my-skills repository and publish the requested changes. Use when Denis asks to change a skill, capture a preference in a skill, or add a new skill to the collection without providing a repository link.
---

Use `~/Work/my-skills` as the default source checkout and `dvoronin-tech/my-skills` on GitHub as the default destination. Follow an explicit repository or branch override. Verify that the checkout and its remote match the intended repository. Publish to the remote default branch when this skill is invoked for an update, unless the user requests local-only work.

1. Find the affected skill under `skills/agents/` or `skills/codex/`. Read its `SKILL.md`, the repository instructions, and any relevant references. Use `skill-creator` when available. Change the source checkout and preserve existing local edits, including edits in the same file.
2. Check the local diff and validate the changed skills. If a new skill needs to be available locally, follow the repository's installation layout. Link only the new skill if the destination is free. Preserve existing links and files.
3. Before publishing, check for local changes and unpublished commits. Use a clean temporary checkout of the remote branch when publishing from the source checkout would include unrelated work. Apply just the requested changes to that remote baseline. If existing local changes overlap, inspect the remote version and reproduce the requested edit there. Review the exact diff, commit, and push without force.
4. Verify that the commit is on the remote branch. Report which skills changed, link the commit, and identify any step that remains blocked. Never reset, stash, or overwrite unrelated local work to publish a skill.
