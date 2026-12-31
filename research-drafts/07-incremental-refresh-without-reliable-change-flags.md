# Incremental refresh without reliable change flags

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We compare change detection methods for sources whose update markers are missing or unreliable, weighing missed changes against cost. *Results are not yet available: no experiment has been run.*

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

| Method | Missing | Stale | Extra | Time | Data scanned |
| --- | --- | --- | --- | --- | --- |
| Full reload |  |  |  |  |  |
| Watermark |  |  |  |  |  |
| Rolling window |  |  |  |  |  |
| Row hash |  |  |  |  |  |
| Partition checksum |  |  |  |  |  |

## Discussion plan

Offer a decision rule based on change rate, clustering and tolerance for stale data.

## Threats and ethics

Simulated changes and one platform limit generality. Use no employer design, code or data.

## Work plan

1. Build the change generator with a ground-truth log.
2. Validate each method on a tiny case.
3. Scale up and measure.

*AI assistance was used in drafting.*
