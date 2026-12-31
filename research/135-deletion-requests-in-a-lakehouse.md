# Deletion requests in a lakehouse

**Aman Bohra · 31 December 2026**

## Abstract

We will measure the cost and completeness of erasing one person's data.

## Introduction

Table history, copies and derived tables keep data after a delete.

## Related work

Review erasure in versioned storage, vacuum behaviour and lineage.

## Questions and hypotheses

- RQ1: Where does data remain after a delete? H1: Old versions, checkpoints and derived outputs.
- RQ2: What does full erasure cost? H2: It grows with table layout and copies.

## Method

Track a synthetic person through a pipeline, run deletion and retention cleanup and search all files.

## Analysis plan

Record residual copies, time and compute at each step.

## What I will measure

Copies remaining and cost per request.

## Discussion plan

Give a procedure that can be verified.

## Threats and ethics

Behaviour depends on platform settings, which are recorded. No employer or client data, code or project details will be used.

## Work plan

1. Build the pipeline.
2. Delete and search.
3. Measure and report.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
