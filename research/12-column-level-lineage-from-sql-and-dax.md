# Column-level lineage from SQL and DAX

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We compare parser, LLM and hybrid extraction of column-level dependencies from SQL and DAX. *I haven’t run this study yet, so any figures further down are only examples.*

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

## Results

*The numbers in this table are made-up examples, not measurements.*

| Method (example numbers) | Precision | Recall | Exact graphs | Invented columns |
| --- | --- | --- | --- | --- |
| Parser | 0.96 | 0.74 | 58 | 0 |
| LLM | 0.83 | 0.81 | 49 | 17 |
| Hybrid | 0.93 | 0.86 | 66 | 3 |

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
