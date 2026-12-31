# Finding duplicate dashboards before migration

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We combine names, fields, measure lineage and query results to find redundant reports, and measure what each signal adds. *Results are not yet available: no experiment has been run.*

## Introduction

Report estates accumulate copies with small changes. Migrating all of them wastes effort, while merging look-alikes wrongly removes something users need.

## Related work

Review code clone detection, schema matching and dataset lineage research. Search vendor tools separately from academic studies.

## Questions and hypotheses

- RQ1: Do lineage and results improve detection over text? H1: the combined score has higher precision.
- RQ2: Which duplicates remain hard? H2: partial overlaps with different grain.

## Method

Generate 200 report definitions from 40 families: exact copies, renames, added filters, changed grain and deliberate look-alikes with similar titles but different measures. Compute title and text similarity, field overlap, lineage-graph overlap and agreement of results over shared filter states. Combine them with a simple logistic model. Split by family so near copies never cross training and test.

## Analysis plan

Report precision, recall, F1 and precision among the top 20 suggestions. Remove one signal at a time. Bootstrap over families.

## Results

| Signals | Precision | Recall | F1 | Top-20 precision |
| --- | --- | --- | --- | --- |
| Text |  |  |  |  |
| Fields |  |  |  |  |
| Lineage |  |  |  |  |
| Results |  |  |  |  |
| All |  |  |  |  |

## Discussion plan

Recommend suggestions for human review, not automatic retirement. Note usage data as a further signal.

## Threats and ethics

A generator may leave clues the detector exploits. Real usage logs can identify people and are excluded.

## Work plan

1. Define duplicate labels in writing.
2. Build the generator and check 30 pairs by hand.
3. Fit, test and analyse errors.

*AI assistance was used in drafting.*
