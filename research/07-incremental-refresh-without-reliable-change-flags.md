# Incremental refresh without reliable change flags

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We compare change detection methods for sources whose update markers are missing or unreliable, weighing missed changes against cost. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

Full reloads are correct but grow costly. Watermarks are cheap but depend on trustworthy timestamps. Late arrivals, silent updates and deletions break that assumption.

## Related work

Review change data capture, incremental view maintenance and lakehouse merge strategies.

## Questions and hypotheses

- RQ1: Which method misses fewest changes? H1: hashing misses fewer than watermarks when timestamps are unreliable.
- RQ2: When is full reload preferable? H2: beyond a change rate that depends on how changes cluster.

## Method

Start from TPC-H tables and its refresh functions, then add updates, deletions, late rows and missing timestamps. Vary change rate (0.1%, 1%, 10%, 30%) and clustering (recent or spread). Implement full reload, watermark, rolling window, row hash and partition checksum. Replay identical change histories on the same compute.

## Analysis plan

Compare each target with the true source state: missing, stale and extra rows. Record elapsed time, data scanned and estimated cost over ten runs. Chart correctness against cost.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Method (example numbers) | Missing | Stale | Extra | Time | Data scanned |
| --- | --- | --- | --- | --- | --- |
| Full reload | 0 | 0 | 0 | 42 min | 100% |
| Watermark | 312 | 188 | 45 | 3 min | 4% |
| Rolling window | 74 | 51 | 45 | 7 min | 12% |
| Row hash | 0 | 0 | 0 | 19 min | 100% |
| Partition checksum | 11 | 8 | 0 | 11 min | 35% |

## Discussion plan

Offer a decision rule based on change rate, clustering and tolerance for stale data.

## Threats and ethics

Simulated changes and one platform limit generality. Use no employer design, code or data.

## Work plan

1. Build the change generator with a ground-truth log.
2. Validate each method on a tiny case.
3. Scale up and measure.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
