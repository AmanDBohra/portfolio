# Model drift across versions

**Aman Bohra · 31 December 2026**

## Abstract

We will track whether a fixed set of analytics questions keeps the same answers across model releases.

## Introduction

A silent model update can change reports built on it.

## Related work

Review behaviour drift in hosted models and regression testing for LLM systems.

## Questions and hypotheses

- RQ1: How many answers change between releases? H1: A noticeable share even when average accuracy rises.
- RQ2: Which question types change most? H2: Ambiguous and multi-step ones.

## Method

Run a frozen question set with fixed settings on each release and execute every query.

## Analysis plan

Report changes from correct to wrong and the reverse.

## What I will measure

Stability and accuracy per release.

## Discussion plan

Suggest release testing.

## Threats and ethics

Sampling noise is separated by repeated runs. No employer or client data, code or project details will be used.

## Work plan

1. Freeze the set.
2. Run on releases.
3. Compare and report.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
