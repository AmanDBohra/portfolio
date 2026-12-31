# Order of operations in translated load logic

**Aman Bohra · 31 December 2026**

## Abstract

We will measure how often converted pipelines change results because steps run in a different order.

## Introduction

Joining before or after filtering and aggregating can change both rows and totals.

## Related work

Review query rewriting, ETL migration and semantics of joins.

## Questions and hypotheses

- RQ1: How often do translations change the order incorrectly? H1: Mostly when scripts rely on table concatenation or repeated loads.
- RQ2: Do row-level checks find errors that totals miss? H2: Yes, many of them.

## Method

Write synthetic load scripts with order-sensitive steps, translate them and compare outputs row by row.

## Analysis plan

Report error rates by construct and by check level.

## What I will measure

Rows that differ and the construct responsible.

## Discussion plan

List the constructs that need manual review.

## Threats and ethics

Synthetic scripts may be cleaner than real ones. No employer or client data, code or project details will be used.

## Work plan

1. Write scripts.
2. Translate and run.
3. Compare and classify.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
