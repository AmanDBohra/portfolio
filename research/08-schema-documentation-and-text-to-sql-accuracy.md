# Schema documentation and text-to-SQL accuracy

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We isolate the contribution of column descriptions, sample values and join hints to LLM-generated SQL accuracy. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

Documentation is costly to write and keep current. Knowing which parts matter lets teams spend effort well.

## Related work

Spider (Yu and colleagues, 2018), BIRD (Li and colleagues, 2023) and later work on schema linking and metadata.

## Questions and hypotheses

- RQ1: What does each metadata type add? H1: sample values help most where filters use coded values.
- RQ2: Does value vary by difficulty? H2: join hints help mainly with multi-table queries.

## Method

Use the BIRD development set. Keep its external evidence out of the main conditions and add it as a separate reference condition, so it does not mask metadata effects. Cross the three metadata types in eight combinations. Fix model, prompt template and temperature; run a second model for robustness.

## Analysis plan

Primary outcome is execution accuracy. Fit a mixed logistic model with the three factors, difficulty and database. Manually inspect 100 failures, including suspected benchmark label errors.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Descriptions (example numbers) | Values | Join hints | Accuracy | Tokens |
| --- | --- | --- | --- | --- |
| No | No | No | 48% | 1,900 |
| Yes | No | No | 55% | 2,600 |
| No | Yes | No | 57% | 2,400 |
| No | No | Yes | 52% | 2,100 |
| Yes | Yes | No | 63% | 3,100 |
| Yes | No | Yes | 59% | 2,800 |
| No | Yes | Yes | 61% | 2,600 |
| Yes | Yes | Yes | 66% | 3,300 |

## Discussion plan

Rank metadata by accuracy gained per token and per hour of writing.

## Threats and ethics

Models may have seen the benchmark. Check its licence before redistributing any material.

## Work plan

1. Reproduce a baseline.
2. Generate and audit metadata variants.
3. Run all conditions and label failures.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
