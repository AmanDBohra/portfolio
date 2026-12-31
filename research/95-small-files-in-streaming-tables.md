# Small files in streaming tables

**Aman Bohra · 31 December 2026**

## Abstract

We will measure how trigger interval and compaction schedule affect cost and query speed.

## Introduction

Frequent small writes make tables slow to read.

## Related work

Review streaming ingestion and file compaction research.

## Questions and hypotheses

- RQ1: How does a shorter interval change query time? H1: It worsens steadily without compaction.
- RQ2: What compaction schedule gives the lowest total cost? H2: Periodic rather than continuous compaction.

## Method

Run a synthetic stream under a grid of settings and query the table at intervals.

## Analysis plan

Compare total cost including compaction.

## What I will measure

File count, query time and compute.

## Discussion plan

Suggest settings by freshness need.

## Threats and ethics

Small test volumes may not scale, so two rates are used. No employer or client data, code or project details will be used.

## Work plan

1. Build the stream.
2. Run the grid.
3. Analyse costs.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
