# Merge strategies for changing records

**Aman Bohra · 31 December 2026**

## Abstract

We will compare three ways of applying changed records to a table.

## Introduction

The fastest write can produce the slowest reads.

## Related work

Review change data capture, slowly changing dimensions and table format documentation.

## Questions and hypotheses

- RQ1: Which method writes fastest? H1: Append with a latest-record view.
- RQ2: Which gives the best read performance after many batches? H2: MERGE with regular compaction.

## Method

Apply the same synthetic change batches with each method and run a fixed query set after each.

## Analysis plan

Plot write and read cost over batches.

## What I will measure

Runtime, files written and query time.

## Discussion plan

Match methods to read and write mixes.

## Threats and ethics

Engine settings strongly affect results and will be listed. No employer or client data, code or project details will be used.

## Work plan

1. Generate changes.
2. Implement methods.
3. Measure over batches.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
