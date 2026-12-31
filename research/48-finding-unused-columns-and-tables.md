# Finding unused columns and tables

**Aman Bohra · 31 December 2026**

## Abstract

We will measure savings from pruning data that no query or report uses.

## Introduction

Warehouses keep columns nobody reads, adding storage and refresh time.

## Related work

Review workload analysis and data lifecycle management.

## Questions and hypotheses

- RQ1: How much can be saved? H1: A noticeable share of storage and refresh time.
- RQ2: How often does pruning break something? H2: Rarely if report definitions are included with logs.

## Method

Generate a warehouse and query log with rare monthly jobs. Derive usage from logs alone and with report definitions, prune, and replay the workload.

## Analysis plan

Compare savings and broken queries by observation window.

## What I will measure

Storage, refresh time and breakages.

## Discussion plan

Recommend a safe observation window and archive step.

## Threats and ethics

A synthetic log controls the answer, so vary the usage pattern. No employer or client data, code or project details will be used.

## Work plan

1. Generate warehouse and log.
2. Derive usage.
3. Prune, replay and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
