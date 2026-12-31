# Automatic test filter selection

**Aman Bohra · 31 December 2026**

## Abstract

We will compare ways of choosing filter combinations so that translation faults are exposed with few queries.

## Introduction

A report has too many filter combinations to test. Teams pick a few by habit.

## Related work

Review combinatorial testing, boundary value analysis and test selection.

## Questions and hypotheses

- RQ1: Which strategy finds most faults per query? H1: Pairwise selection with boundary values beats random.
- RQ2: Where do the remaining faults hide? H2: In empty selections and missing keys.

## Method

Make 300 mutated measures on a synthetic model. Generate equal-sized test sets by random, pairwise and boundary methods and run each against every mutant.

## Analysis plan

Plot faults found against number of queries and compare the areas under the curves.

## What I will measure

Faults found per 100 queries and faults no strategy found.

## Discussion plan

Recommend a default test set a team can generate automatically.

## Threats and ethics

Mutants may not match real translation mistakes. Results depend on the data distribution. No employer or client data, code or project details will be used.

## Work plan

1. Define mutation types.
2. Write the three selectors.
3. Run, repeat with new seeds and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
