# The paper

`main.tex` is the paper. `refs.bib` is its bibliography. `main.pdf` is the
compiled output, committed because only P1 has a TeX installation.

## Building

TeX Live or MiKTeX, then:

```
latexmk -pdf main.tex
```

Or without latexmk: `pdflatex main`, `bibtex main`, `pdflatex main` twice.

**No TeX installed?** Upload `main.tex` and `refs.bib` to Overleaf and it will
build there unchanged. Nothing in the preamble is unusual — article, geometry,
amsmath, booktabs, graphicx, xcolor, caption, microtype, natbib, hyperref.

The two figures are read from `../results/` via `\graphicspath`, so the paper
always shows the committed figures rather than a stale copy.

## Editorial notes

Red `[TODO: ...]` and `[Li-ref]` markers appear in the PDF on purpose. To hide
them for a clean read, change one line near the top of `main.tex`:

```latex
\showtodosfalse   % was \showtodostrue
```

## Status

Prose source is `../reports/PAPER_DRAFT.md`; the section drafts in `../reports/`
are the record of how the argued sections were written.

**One real blocker:** `Li 2024` has no bibliographic record anywhere in this
project and carries a clearance R² of 0.546 that §§1, 2 and 6 cite. The
`refs.bib` entry is a placeholder and prints `REFERENCE INCOMPLETE` in the
reference list so it cannot be missed. Supply the reference and check the figure
at source, or remove the citation and the figure with it.

Beyond that: the abstract was written last and should be rewritten first, and
the D-number parentheticals carried over from the decision record need to become
ordinary citations.
