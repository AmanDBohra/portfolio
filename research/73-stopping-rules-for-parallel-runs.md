# Stopping rules for parallel runs

**Aman Bohra · 31 December 2026**

## Abstract

We will estimate how many clean refresh cycles are needed before an old report can be retired.

## Introduction

Parallel runs are often ended by date or budget and not by the chance that faults remain.

## Related work

Review software release stopping rules, reliability growth models and migration testing practice.

## Questions and hypotheses

- RQ1: How fast do undiscovered faults fall with each cycle? H1: Quickly at first and then very slowly for date-dependent faults.
- RQ2: Does a rule based on data coverage beat a fixed number of cycles? H2: Yes, it stops earlier with no more remaining faults.

## Method

Simulate daily loads with faults that appear only on certain dates, values or combinations. Compare fixed-length runs with coverage-based stopping rules.

## Analysis plan

Plot remaining faults against cycles for each rule over many simulated histories.

## What I will measure

Cycles used and faults still hidden at stopping.

## Discussion plan

Give a rule a team can compute from its own data calendar.

## Threats and ethics

Simulated faults may not match real ones, so results are relative. No employer or client data, code or project details will be used.

## Work plan

1. Define fault types.
2. Build the simulator.
3. Compare rules and report.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
