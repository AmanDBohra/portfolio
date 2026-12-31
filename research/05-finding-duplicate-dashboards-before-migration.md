# Finding duplicate dashboards before migration

**Aman Bohra · 31 December 2026**

## Abstract

We will combine names, fields, measure lineage and query results to find redundant reports, and measure what each signal adds.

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

## What I will measure

Precision, recall, F1 and top-20 precision for text, field, lineage and result signals, alone and combined.

## Discussion plan

Recommend suggestions for human review, not automatic retirement. Note usage data as a further signal.

## Threats and ethics

A generator may leave clues the detector exploits. Real usage logs can identify people and are excluded.

## Work plan

1. Define duplicate labels in writing.
2. Build the generator and check 30 pairs by hand.
3. Fit, test and analyse errors.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
