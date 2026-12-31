# Idempotency faults in pipelines

**Aman Bohra · 31 December 2026**

## Abstract

We will test which common pipeline designs duplicate or lose rows when a job is rerun.

## Introduction

Retries are routine, so a job must give the same result twice.

## Related work

Review exactly-once processing, idempotent writes and fault injection.

## Questions and hypotheses

- RQ1: Which designs fail under interruption? H1: Plain appends and multi-step writes without a transaction.
- RQ2: Do key based merges remove the faults? H2: Mostly, unless keys are not unique in the source.

## Method

Implement several designs, stop them at random points, rerun and compare with the expected table.

## Analysis plan

Report duplicate and lost rows by design over many runs.

## What I will measure

Share of runs that end incorrect.

## Discussion plan

List safe patterns with their costs.

## Threats and ethics

Forced stops may not cover all real failures. No employer or client data, code or project details will be used.

## Work plan

1. Write the designs.
2. Add the interrupter.
3. Run and count.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
