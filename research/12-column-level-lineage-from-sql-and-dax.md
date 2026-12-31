# Column-level lineage from SQL and DAX

**Aman Bohra · 31 December 2026**

## Abstract

We will compare parser, LLM and hybrid extraction of column-level dependencies from SQL and DAX.

## Introduction

Impact analysis and audit need to know which source columns shape each output. Aliases, nested queries, star expansion and filter context complicate this.

## Related work

Review data provenance, SQL lineage parsers and LLM-based program analysis.

## Questions and hypotheses

- RQ1: Which method is most accurate? H1: parsers are more precise on supported SQL.
- RQ2: Where do LLMs help? H2: on DAX and unsupported syntax, with some invented links.

## Method

Write 60 SQL queries and 40 DAX measures over one schema, graded by complexity. Label each dependency as copied, derived or used only in filtering. Two labellers work independently and reconcile. Compare an open parser, an LLM and a hybrid that validates column names against the schema and flags disagreements. State clearly which DAX constructs the parser cannot handle.

## Analysis plan

Report edge precision, recall and F1 by dependency type and complexity, exact-graph match and items flagged for review.

## What I will measure

Precision, recall, exact graph matches and invented columns for the parser, the LLM and the hybrid.

## Discussion plan

State what an audit may rely on without human checking.

## Threats and ethics

Hand-written code may under-represent messy production logic. Dynamic SQL is excluded.

## Work plan

1. Write a labelling guide.
2. Pilot ten items and fix disagreements.
3. Label, run and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
