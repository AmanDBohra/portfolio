# Synthetic test data that keeps the faults

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether synthetic data reveals the same pipeline bugs as source data.

## Introduction

Teams avoid using real data for testing, but simple fake data may never trigger a bug.

## Related work

Review synthetic data generation and test data adequacy.

## Questions and hypotheses

- RQ1: Which method reproduces most bugs? H1: Methods that keep skew, nulls and keys.
- RQ2: Can rules added by hand close the gap? H2: Mostly.

## Method

Take public datasets, create copies by random, statistical and learned generators, and run the same set of buggy pipelines on each.

## Analysis plan

Report the share of bugs shown by source data that each copy also shows.

## What I will measure

Bug reproduction rate and generation effort.

## Discussion plan

Advise which properties to preserve.

## Threats and ethics

The planted bugs shape the result. No employer or client data, code or project details will be used.

## Work plan

1. Write buggy pipelines.
2. Generate copies.
3. Run and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
