# Tolerance thresholds in reconciliation

**Aman Bohra · 31 December 2026**

## Abstract

We will measure how often percentage tolerances hide real logic errors.

## Introduction

A small tolerance feels safe, but a wrong rule affecting few rows can fall well inside it.

## Related work

Review reconciliation practice, materiality in auditing and numerical comparison of query results.

## Questions and hypotheses

- RQ1: How many injected faults pass common thresholds? H1: Many row-affecting faults pass at totals even with tight limits.
- RQ2: Does comparing at a finer grain help? H2: Yes, but false alarms rise from rounding.

## Method

Inject faults affecting different shares of rows into generated sales data. Compare absolute, relative and exact thresholds at several aggregation levels.

## Analysis plan

Report missed faults and false alarms for each threshold and level.

## What I will measure

Miss rate and false alarm rate.

## Discussion plan

Suggest thresholds that depend on grain and number type.

## Threats and ethics

One data distribution may favour certain thresholds, so several will be used. No employer or client data, code or project details will be used.

## Work plan

1. Generate data and faults.
2. Apply thresholds.
3. Tabulate and write up.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
