# Number formatting and null handling in migrations

**Aman Bohra · 31 December 2026**

## Abstract

We will catalogue and test the display and null rules that make migrated figures look wrong although the logic is right.

## Introduction

A blank, a zero and a dash mean different things to a reader. Qlik and Power BI do not treat them identically.

## Related work

Review official documentation and community reports on nulls, blanks, rounding and formats in both tools.

## Questions and hypotheses

- RQ1: Which behaviours differ? H1: Several differ in division, averages and sorting of missing values.
- RQ2: Can each be fixed with a standard pattern? H2: Most can.

## Method

Build a small table of edge cases. Apply the same calculations and formats in both tools and record the output. Write and test a fix for each difference.

## Analysis plan

Tabulate each case as same, different but fixable, or different.

## What I will measure

A tested difference table with fixes and tool versions.

## Discussion plan

Turn the table into a pre-migration checklist.

## Threats and ethics

Behaviour changes between releases, and regional settings affect formats. No employer or client data, code or project details will be used.

## Work plan

1. List the edge cases.
2. Test both tools.
3. Write fixes and retest.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
