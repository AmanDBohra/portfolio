# Choosing between full and incremental rebuilds

**Aman Bohra · 31 December 2026**

## Abstract

We will find the change volume at which a full rebuild becomes cheaper than an incremental load.

## Introduction

Incremental logic adds complexity that is not always repaid.

## Related work

Review incremental view maintenance and lakehouse cost guidance.

## Questions and hypotheses

- RQ1: Where is the break-even point? H1: At a moderate share of changed rows, lower for scattered updates.
- RQ2: Does table layout move it? H2: Yes, clustering on the key raises it.

## Method

Generate tables of several sizes, vary inserts and updates, and run both methods repeatedly.

## Analysis plan

Fit cost and time against change share and report break-even points.

## What I will measure

Runtime, compute cost and files rewritten.

## Discussion plan

Offer a simple decision rule.

## Threats and ethics

Results are specific to the engine and cluster used, which will be recorded. No employer or client data, code or project details will be used.

## Work plan

1. Generate data.
2. Run the grid.
3. Fit and report.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
