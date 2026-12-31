# Qlik synthetic keys and result correctness

**Aman Bohra · 31 December 2026**

## Abstract

We will test when synthetic keys change results or performance.

## Introduction

Developers are told to avoid synthetic keys, often without knowing when they matter.

## Related work

Review Qlik documentation on associations and data modelling guidance.

## Questions and hypotheses

- RQ1: Under which data conditions do totals differ? H1: When key combinations are incomplete.
- RQ2: How large is the cost in memory and time? H2: It grows sharply with the number of distinct combinations.

## Method

Generate paired models with and without synthetic keys and compare totals under recorded selections.

## Analysis plan

Report differences and resource use by data size.

## What I will measure

Mismatched totals, memory and calculation time.

## Discussion plan

Give conditions under which the warning applies.

## Threats and ethics

Results depend on engine version. No employer or client data, code or project details will be used.

## Work plan

1. Generate data.
2. Build both models.
3. Measure and compare.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
