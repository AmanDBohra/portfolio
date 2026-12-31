# Variable expansion as a source of translation errors

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether expressions that use Qlik dollar expansion are translated less accurately.

## Introduction

Variables hide logic that a model must reconstruct before it can translate.

## Related work

Review macro expansion in program translation and work on LLM code translation.

## Questions and hypotheses

- RQ1: Are expressions with variables wrong more often? H1: Yes, by a clear margin.
- RQ2: Does supplying the expanded text remove the gap? H2: It removes most of it except where values depend on selections.

## Method

Write matched pairs of expressions with and without variables over synthetic data. Translate with several models and check by executing results.

## Analysis plan

Compare pass rates with a paired test per expression pair.

## What I will measure

Pass rate by variable type and prompt.

## Discussion plan

Advise whether to expand variables before translation.

## Threats and ethics

Hand-written pairs may not reflect real applications. No employer or client data, code or project details will be used.

## Work plan

1. Write the pairs.
2. Run translations.
3. Execute, compare and report.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
