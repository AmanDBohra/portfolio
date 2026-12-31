# Mutation testing for BI measures

**Aman Bohra · 31 December 2026**

## Abstract

We will use deliberately altered DAX measures to score how well reconciliation checklists catch mistakes.

## Introduction

Teams trust a checklist without knowing what it misses. Mutation testing gives a measurable answer.

## Related work

Review mutation testing and data reconciliation practice.

## Questions and hypotheses

- RQ1: What share of mutants do common checks catch? H1: Grand total checks miss many.
- RQ2: Which added check helps most? H2: Grouped totals with filters.

## Method

Define operators such as dropping a filter, swapping aggregation and changing relationship use. Apply them to measures from public samples and run each checklist on every mutant.

## Analysis plan

Report the share caught per check and in combination, after removing mutants that cannot differ.

## What I will measure

Catch rate by check and operator, and run cost.

## Discussion plan

Propose the smallest checklist that catches most mutants.

## Threats and ethics

Operators may not mirror human errors. Equivalent mutants must be judged by hand on a sample. No employer or client data, code or project details will be used.

## Work plan

1. Define and implement operators.
2. Implement the checks.
3. Run and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
