# Translating Qlik load scripts to Power Query M with LLMs

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

BI migration requires rebuilding data preparation as well as measures. We study how faithfully LLMs convert Qlik load scripts into Power Query M, judging each conversion by the tables it produces. We compare single attempts, repeated attempts and repair guided by row differences. *I haven’t run this study yet, so any figures further down are only examples.*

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

*The numbers in this table are made-up examples, not measurements.*

| Construct (example numbers) | One attempt | Restart | Repair |
| --- | --- | --- | --- |
| Joins | 68 | 81 | 86 |
| Concatenation | 57 | 70 | 79 |
| Mapping loads | 54 | 69 | 74 |
| Resident aggregation | 49 | 63 | 72 |
| Row-order functions | 31 | 44 | 52 |
| Incremental loads | 42 | 58 | 67 |

## Discussion plan

Separate errors a reviewer would notice from silent ones. State which groups need manual review.

## Threats and ethics

Author-written scripts may be simpler than real ones. Sampled inputs cannot prove equivalence. Use no employer or client scripts.

## Work plan

1. Pilot six scripts, one per group.
2. Build the table comparer and test it on planted errors.
3. Freeze prompts, then run and label failures.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
