# How we work

Four people, one repository, frozen interfaces. This file is the routine.
If you follow it, you will not lose work and you will not break anybody
else's. It assumes no prior git experience.

Written for Windows PowerShell. On macOS or Linux the git commands are
identical; only the virtual-environment line differs, as noted.

---

## 1. One-time setup

```powershell
git clone https://github.com/Yasaswini-ch/mol2pat.git
cd mol2pat
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python -m pytest
```

The last line must say **265 passed, 10 skipped**. If anything *failed*,
stop and ask in the group before changing anything — a red suite on a fresh
clone is our problem, not yours.

The 10 skips are expected and are not failures. They wait on a fitted model,
which `make baseline` and `scripts/12_fit_chemprop.py` produce; until you run
those, the tests that would check their output skip themselves rather than
pass on nothing.

On macOS or Linux, use `source .venv/bin/activate` instead.

Tell git who you are, once:

```powershell
git config --global user.name "Your Name"
git config --global user.email "your@email"
```

---

## 2. Every single time you sit down to work

**Pull first. Always.** Someone else has probably pushed since you last
looked, and starting from stale code is how two people end up rewriting the
same file.

```powershell
git switch main
git pull
```

Then open [TASKS.md](TASKS.md), pick a task **that you own**, and mark it
`[~]` with your initials.

### Work on a branch, not on main

```powershell
git switch -c track-c-baseline
```

Use a short name that says what it is: `track-c-baseline`,
`track-b-profiles`, `fix-cmax-units`.

Why: if the work goes wrong you throw the branch away and `main` is
untouched. Working directly on `main` means a mistake is everyone's
mistake.

### While you work

Commit when a piece works, not once at the end. Small commits are easy to
undo; one enormous commit is not.

```powershell
python -m pytest
git add -A
git status
git commit -m "Add Morgan fingerprint baseline for clearance"
```

Run the tests **before** you commit. `git status` before you commit shows
what you are about to include — look at it, and make sure there is nothing
there you did not mean to add.

### When the task is done

Tick the box in `TASKS.md` to `[x]` in the same commit as the code, then:

```powershell
git switch main
git pull
git switch track-c-baseline
git merge main
python -m pytest
git push -u origin track-c-baseline
```

That `git merge main` brings in everyone else's work and lets you fix any
clash on your own branch, where it is safe. Then open a pull request on
GitHub and ask the other lead to look at it.

Once it is merged, delete the branch and start the next task from a fresh
`git pull`.

---

## 3. Rules that are not negotiable

These come from `CLAUDE.md` section 2 and `documents/DECISIONS.md`. Breaking one does
not usually cause an error — it causes a wrong number that looks right.

- **Never regenerate the splits.** BOTH are frozen: `data/splits/`
  (D-013, superseded) and `data/splits_scaffold_balanced/` (D-026, the
  split of record). Report against the second unless you say why not.
  `build_splits()` refuses to run while the files exist; do not force it.
- **Never edit a file in `data/raw/`.** Append-only. If a download looks
  wrong, say so, do not fix it in place.
- **`main` is always green.** Never push to `main` with failing tests.
- **Do not change a shared interface** — anything in CLAUDE.md section 6 —
  without both leads agreeing.
- **Stay in your own track's files.** Four people are working against frozen
  interfaces. If another track's file is in your way, ask its owner.
- **Never `git push --force`.** It deletes other people's commits. If you
  think you need it, you need help instead.
- **Every reported number is committed with the hash that produced it.**
  A number in a slide with no commit hash is not a result.

---

## 4. Decisions get written down

If you make a choice that would be annoying to reverse — a model
architecture, a cutoff, a data source — add an entry to `documents/DECISIONS.md`
using the template at the bottom of that file. Say what you rejected and
why.

`documents/DECISIONS.md` is append-only: never delete an entry, add a new one that
supersedes it.

The reason this matters: a decision without its reasoning gets quietly
reversed by whoever finds it inconvenient six weeks later, and nobody
notices until the numbers move.

---

## 5. When something goes wrong

Nothing here is unrecoverable as long as you have not force-pushed. Ask
before trying something you are unsure about.

**"I have edits I want to throw away."**
```powershell
git restore path/to/file.py
```

**"I committed on `main` by mistake and have not pushed."** Move the commit
onto a branch:
```powershell
git branch my-work
git reset --hard origin/main
git switch my-work
```

**"`git pull` says merge conflict."** Git has marked the clashing lines in
the file with `<<<<<<<` and `>>>>>>>`. Open it, keep the version that should
win, delete the markers, then:
```powershell
git add path/to/file.py
git commit
```
In `TASKS.md` a conflict usually means two people ticked different boxes —
keep both ticks.

**"I do not know what state I am in."** This is read-only and safe to run
at any time:
```powershell
git status
git log --oneline -10
```
Paste the output in the group chat rather than guessing.

---

## 6. The weekly rhythm

- **Monday sync.** Anything that changes a shared interface is agreed here,
  not in a private message.
- **Before the sync**, update your `TASKS.md` lines so the board is true.
- **Any blocked task** gets `[!]` and one line saying what is blocking it.
  A silent blocked task is the expensive kind.
