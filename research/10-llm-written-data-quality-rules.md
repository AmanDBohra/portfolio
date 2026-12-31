# LLM-written data quality rules

**Aman Bohra · 31 December 2026**

## Abstract

We will compare LLM-written validation rules with profiling-based and hand-written rules on unseen, injected defects.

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

## What I will measure

Recall for missing, range, duplicate, format and cross-column defects, and overall precision, for profiling, hand-written and LLM rules.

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
