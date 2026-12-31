# Translating Tableau level-of-detail expressions to DAX

**Aman Bohra · 31 December 2026**

## Abstract

We will measure how reliably LLMs translate FIXED, INCLUDE and EXCLUDE expressions.

## Introduction

Level-of-detail expressions set their own grain, which DAX expresses through context changes. Errors can be hard to see.

## Related work

Review documentation on both languages and studies of LLM code translation.

## Questions and hypotheses

- RQ1: Do the three types translate equally well? H1: FIXED passes more often than INCLUDE and EXCLUDE.
- RQ2: Does giving the view's dimensions help? H2: It raises the pass rate.

## Method

Write 60 expressions over a public retail sample. Prompt several models with and without the view layout. Compare results at several grouping levels.

## Analysis plan

Report pass rates by type and prompt, with intervals.

## What I will measure

Pass rate by expression type, model and prompt.

## Discussion plan

Give translation patterns that held up and those that failed.

## Threats and ethics

Hand-written expressions may not cover real use. Public samples may appear in training data. No employer or client data, code or project details will be used.

## Work plan

1. Write and verify reference expressions.
2. Run the prompts.
3. Execute, compare and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
