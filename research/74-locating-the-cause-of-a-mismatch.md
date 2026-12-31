# Locating the cause of a mismatch

**Aman Bohra · 31 December 2026**

## Abstract

We will compare search strategies for finding which filter, join or rule makes two reports differ.

## Introduction

Finding a mismatch is easy. Explaining it can take hours of manual drilling.

## Related work

Review delta debugging, data lineage, explanation of aggregate differences and root cause analysis.

## Questions and hypotheses

- RQ1: Do automatic strategies need fewer queries than manual style drilling? H1: Yes, especially when the cause involves two fields.
- RQ2: Which causes are hardest to isolate? H2: Join multiplicity is harder than a wrong filter value.

## Method

Plant one known cause at a time in a synthetic model. Run greedy drill-down, bisection and lineage-guided search on the same cases.

## Analysis plan

Compare queries to the correct cause with paired tests over cases.

## What I will measure

Queries needed and share of causes found.

## Discussion plan

Recommend a search order for migration teams.

## Threats and ethics

Single planted causes are simpler than real mixtures. No employer or client data, code or project details will be used.

## Work plan

1. List cause types.
2. Implement three searches.
3. Run on many seeds and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
