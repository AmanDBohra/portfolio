# LLM-written data quality rules

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We compare LLM-written validation rules with profiling-based and hand-written rules on unseen, injected defects. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

Rule writing is often skipped because it is slow. Generated rules could help if they do not overfit or raise constant false alarms.

## Related work

Schelter and colleagues (2018) on Deequ, constraint discovery and LLM-based data cleaning.

## Questions and hypotheses

- RQ1: Which source detects most? H1: LLM rules add cross-column checks that profiling misses.
- RQ2: Do descriptions help? H2: they raise precision.

## Method

Select six public tables with documented fields. Split into clean reference and test parts. Create rules from the reference part only. Inject five defect types at 1% and 5%: missing, range, duplicate, format and cross-column. Execute all rules automatically and discard those that fail to run, counting them.

## Analysis plan

Report row-level precision, recall and F1 per defect type, rules rejected by the clean data and minutes of human review. Repeat injection with ten seeds.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Source (example numbers) | Missing | Range | Duplicate | Format | Cross-column | Precision |
| --- | --- | --- | --- | --- | --- | --- |
| Profiling | 0.91 | 0.62 | 0.88 | 0.90 | 0.05 | 0.86 |
| Hand-written | 0.84 | 0.79 | 0.81 | 0.83 | 0.62 | 0.90 |
| LLM | 0.86 | 0.82 | 0.80 | 0.85 | 0.71 | 0.78 |
| LLM with descriptions | 0.89 | 0.85 | 0.84 | 0.88 | 0.79 | 0.82 |

## Discussion plan

Suggest a combined workflow with human approval.

## Threats and ethics

Source data may hold unlabelled defects. Respect dataset licences and avoid personal data.

## Work plan

1. Choose and audit datasets.
2. Build the injector.
3. Generate, run and review rules.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
