# Schema documentation and text-to-SQL accuracy

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We isolate the contribution of column descriptions, sample values and join hints to LLM-generated SQL accuracy. *Results are not yet available: no experiment has been run.*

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

| Descriptions | Values | Join hints | Accuracy | Tokens |
| --- | --- | --- | --- | --- |
| No | No | No |  |  |
| Yes | No | No |  |  |
| No | Yes | No |  |  |
| No | No | Yes |  |  |
| Yes | Yes | No |  |  |
| Yes | No | Yes |  |  |
| No | Yes | Yes |  |  |
| Yes | Yes | Yes |  |  |

## Discussion plan

Rank metadata by accuracy gained per token and per hour of writing.

## Threats and ethics

Models may have seen the benchmark. Check its licence before redistributing any material.

## Work plan

1. Reproduce a baseline.
2. Generate and audit metadata variants.
3. Run all conditions and label failures.

*AI assistance was used in drafting.*
