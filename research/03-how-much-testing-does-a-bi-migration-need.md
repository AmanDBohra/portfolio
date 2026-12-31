# How much testing does a BI migration need?

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

Migration sign-off often rests on a few matching totals. We inject known faults into measures and compare how reliably different filter-state sampling strategies reveal them. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

The space of selections and groupings is too large to test fully. Teams need evidence for how many checks to run and which ones.

## Related work

Review mutation testing and combinatorial interaction testing, including work by Kuhn and colleagues on how few interacting factors trigger many software faults. Also search for BI regression testing.

## Questions and hypotheses

- RQ1: Which strategy detects most faults per query? H1: targeted states beat random states at small budgets.
- RQ2: Which faults pass total checks? H2: grouping and filter-removal faults often do.

## Method

Write 50 reference measures on a synthetic star schema with known results. Generate about six faulty variants of each: removed or added filter removal, shifted date boundaries, changed blank handling, wrong aggregation level and wrong set operator. Remove variants that are equivalent over an exhaustive check on a small dataset.

Compare four strategies at budgets of 5, 10, 20 and 50 states: totals only, uniform random, pairwise coverage and boundary-targeted. Boundary states include empty selections, single values, period edges and values conflicting with the measure’s own filter.

## Analysis plan

The outcome is whether a variant is detected. Repeat random strategies over 30 seeds. Plot detection against budget, report intervals by resampling measures, and record query time.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Strategy (example numbers) | 5 | 10 | 20 | 50 |
| --- | --- | --- | --- | --- |
| Totals only | 34 | 34 | 34 | 34 |
| Random | 48 | 61 | 70 | 82 |
| Pairwise | 57 | 70 | 79 | 90 |
| Targeted | 66 | 79 | 87 | 95 |

## Discussion plan

Turn the curves into a test checklist, and name the fault types that no strategy caught reliably.

## Threats and ethics

Injected faults may not mirror human mistakes. One schema limits generality. All data is synthetic.

## Work plan

1. Build the dataset and measures.
2. Write fault operators and filter equivalents.
3. Run sampling and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
