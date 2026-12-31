# LLM-written data quality rules

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We compare LLM-written validation rules with profiling-based and hand-written rules on unseen, injected defects. *Results are not yet available: no experiment has been run.*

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

| Source | Missing | Range | Duplicate | Format | Cross-column | Precision |
| --- | --- | --- | --- | --- | --- | --- |
| Profiling |  |  |  |  |  |  |
| Hand-written |  |  |  |  |  |  |
| LLM |  |  |  |  |  |  |
| LLM with descriptions |  |  |  |  |  |  |

## Discussion plan

Suggest a combined workflow with human approval.

## Threats and ethics

Source data may hold unlabelled defects. Respect dataset licences and avoid personal data.

## Work plan

1. Choose and audit datasets.
2. Build the injector.
3. Generate, run and review rules.

*AI assistance was used in drafting.*
