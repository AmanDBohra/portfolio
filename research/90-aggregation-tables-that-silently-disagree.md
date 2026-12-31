# Aggregation tables that silently disagree

**Aman Bohra · 31 December 2026**

## Abstract

We will measure how summary tables drift from detail data and which checks find it.

## Introduction

Users switch between summary and detail without knowing it.

## Related work

Review materialised view maintenance and aggregate consistency.

## Questions and hypotheses

- RQ1: Which causes produce disagreement most often? H1: Late rows and filter columns missing from the summary.
- RQ2: Which check detects it cheapest? H2: Sampled comparisons by date partition.

## Method

Simulate loads with delayed and corrected rows, then compare summary and detail answers.

## Analysis plan

Report frequency and size of disagreement and detection cost.

## What I will measure

Mismatch rate, delay to detection and compute.

## Discussion plan

Suggest refresh and monitoring rules.

## Threats and ethics

Simulated delays may not match a given business. No employer or client data, code or project details will be used.

## Work plan

1. Build tables.
2. Simulate changes.
3. Test checks and write up.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
