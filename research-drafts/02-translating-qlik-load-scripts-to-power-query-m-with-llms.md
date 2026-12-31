# Translating Qlik load scripts to Power Query M with LLMs

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

BI migration requires rebuilding data preparation as well as measures. We study how faithfully LLMs convert Qlik load scripts into Power Query M, judging each conversion by the tables it produces. We compare single attempts, repeated attempts and repair guided by row differences. *Results are not yet available: no experiment has been run.*

## Introduction

Qlik scripts can concatenate tables automatically when field names match, link tables through shared names and depend on row order. M states such operations explicitly. A script translated line by line may therefore run and still duplicate, drop or retype rows. Silent errors of this kind reach every report built on the data.

## Related work

Position the study against execution-based code translation, including Yang and colleagues (2024) and Eniser and colleagues (2025). Search separately for ETL code migration and data-pipeline translation.

## Questions and hypotheses

- RQ1: Which constructs fail most? H1: implicit behaviour fails more often than explicit joins.
- RQ2: Does difference-guided repair beat restarting? H2: it helps for schema errors more than for row-order errors.

## Method

Write 60 synthetic scripts, 10 per group: joins, concatenation, mapping loads, resident aggregation, row-order functions and incremental loads. Keep 12 more for prompt design. Each script gets three input datasets covering duplicates, nulls, unmatched keys and empty tables. One dataset gives feedback; two are held out.

Export Qlik outputs as the reference. Give each model the script and input schemas. Condition A allows one attempt. B allows five fresh attempts. C allows five, returning a sample of missing and extra rows after each failure.

## Analysis plan

A script passes if column names, types and row multisets match on all held-out inputs. Compare row order only when the script defines it. Report pass rates by group with 95% intervals, and compare B and C with McNemar’s exact test.

## Results

| Construct | One attempt | Restart | Repair |
| --- | --- | --- | --- |
| Joins |  |  |  |
| Concatenation |  |  |  |
| Mapping loads |  |  |  |
| Resident aggregation |  |  |  |
| Row-order functions |  |  |  |
| Incremental loads |  |  |  |

## Discussion plan

Separate errors a reviewer would notice from silent ones. State which groups need manual review.

## Threats and ethics

Author-written scripts may be simpler than real ones. Sampled inputs cannot prove equivalence. Use no employer or client scripts.

## Work plan

1. Pilot six scripts, one per group.
2. Build the table comparer and test it on planted errors.
3. Freeze prompts, then run and label failures.

*AI assistance was used in drafting.*
