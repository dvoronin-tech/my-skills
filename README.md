# My skills

Personal agent skills for Cursor and Codex. Engineering skills descend from
[Matt Pocock's collection](https://github.com/mattpocock/skills).

The installer installs skills and rules only for agent hosts whose home is already a directory. It prints each host it finds. When a known home is absent, it prints that the host was skipped.

- `cursor` — `~/.cursor`
- `codex` — `$CODEX_HOME`, or `~/.codex` when `CODEX_HOME` is unset
- `claude` — `~/.claude`

`~/.agents/skills` is the user skill directory. The installer creates it when it installs skills. Codex loads both skill groups from this directory. The installer adds the Codex-specific group only when it detects Codex.

| Repository path | Installed path | Hosts |
| --- | --- | --- |
| `skills/agents/<name>` | `~/.agents/skills/<name>` | Cursor or Codex |
| `skills/codex/<name>` | `~/.agents/skills/<name>` | Codex |
| `rules/AGENTS.md` | `~/.cursor/AGENTS.md` | Cursor |
| `rules/cursor/*.mdc` | `~/.cursor/rules/<filename>` | Cursor |
| `rules/AGENTS.md` | `$CODEX_HOME/AGENTS.md` (`~/.codex/AGENTS.md` by default) | Codex |
| `rules/AGENTS.md` | `~/.claude/CLAUDE.md` | Claude |

`rules/AGENTS.md` is one file. Codex loads `$CODEX_HOME/AGENTS.md`. Claude loads those same bytes from `~/.claude/CLAUDE.md`. Cursor loads `~/.cursor/rules` on its own. `rules/cursor/read-agents-md.mdc` tells Cursor to read `~/.cursor/AGENTS.md` as well.

## Skills

`skills/agents/`:

- `code-review`
- `design-taste-frontend` — [Taste Skill 2.5.1](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0), for frontend design and review. Browser checks require Node.js 22+ and Chrome, Edge, or Chromium.
- `domain-modeling`
- `grill-me` — the interview. `/grill-with-docs` calls it together with `domain-modeling`
- `grill-with-docs`
- `handoff`
- `implement`
- `implement-spec`
- `prototype`
- `retro` — writing rules for Cursor, Codex, and Claude Code are in `retro/writing.md`
- `setup-workflow`
- `board` — how to run the grill / spec / ticket board from setup-workflow, Linear and local.
- `tdd` — module vocabulary is in `tdd/codebase-design.md`
- `tickets-to-spec`
- `to-spec`
- `to-tickets`
- `update-skills` — update personal skills and publish the requested changes

`skills/codex/`:

- `image-compression`
- `setup-design`

`setup-workflow` writes triage roles from `setup-workflow/triage-labels.md`. There is no separate triage skill.

Host rules live in `rules/`.

## Install

You need Git and Python 3.

```sh
git clone git@github.com:dvoronin-tech/my-skills.git
cd my-skills
python3 install.py
```

On Windows, the installer copies skill folders and rule files by default. On other platforms it creates symlinks to this checkout. Keep the checkout on disk if you use links. Edit skills and rules here, commit, and push to save your changes. Running the installer again keeps links that already point to this checkout.

If an existing skill or rule would be replaced, the installer stops before making any change. To keep those versions in dated backup folders and install this collection:

```sh
python3 install.py --replace
```

Skill backups are stored beside the relevant `skills/` folder, as `skills-backup-<date-and-time>/<skill-name>`. Rule backups use that same timestamp. Cursor's `AGENTS.md` and `*.mdc` files go to `~/.cursor/rules-backup-<date-and-time>/`. Codex's `AGENTS.md` goes to `$CODEX_HOME/rules-backup-<date-and-time>/`. Claude's `CLAUDE.md` goes to `~/.claude/rules-backup-<date-and-time>/`. Backups are local and are not pushed to GitHub.

On Windows, run `python install.py`. If you installed a previous version, check `$CODEX_HOME/skills` (usually `~/.codex/skills`) for older copies of the Codex-specific skills. Remove those old entries if they appear alongside the new ones. Use `--copy` on other platforms to opt into copies.

## Image compression

`image-compression` needs Node.js, ImageMagick (`magick`), and `pngquant` on `PATH`.

```sh
brew install imagemagick pngquant
```

## Update another computer

```sh
git pull --ff-only
python3 install.py
```

Existing symlinks see edited files immediately. Rerunning the installer also links newly added skills and rules. For copy installations, use `python install.py --replace` on Windows or `python3 install.py --copy --replace` on other platforms.
