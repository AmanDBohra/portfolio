# Robustness to renamed and messy columns

**Aman Bohra · 31 December 2026**

## Abstract

We will measure how text-to-SQL accuracy falls as column names become cryptic.

## Introduction

Benchmarks tend to use readable names. Many warehouses do not.

## Related work

Review schema linking and robustness tests for text-to-SQL.

## Questions and hypotheses

- RQ1: How fast does accuracy fall? H1: Sharply once names lose whole words.
- RQ2: Does a data dictionary restore it? H2: Largely but not fully.

## Method

Rename columns in a public benchmark at graded levels using fixed rules, rewrite the reference queries and rerun with and without a dictionary.

## Analysis plan

Report accuracy by level and condition with intervals over databases.

## What I will measure

Accuracy curve, recovery from the dictionary and typical errors.

## Discussion plan

Estimate which documentation work pays off.

## Threats and ethics

Rule-made names may differ from real legacy names. No employer or client data, code or project details will be used.

## Work plan

1. Write renaming rules.
2. Verify rewritten queries.
3. Run and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
