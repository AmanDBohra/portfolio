# Checking Section Access to row-level security conversion

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We test converted access rules by comparing the exact rows visible to each synthetic user in both tools. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

An access error gives no warning to the person who sees too much. Qlik reduction and Power BI roles differ. For example, a wildcard in Section Access refers to values listed in the access table, and multiple Power BI roles combine their permissions. Both behaviours still need to be confirmed in current documentation and testing.

## Related work

Access-control policy testing, policy translation and database row-level security.

## Questions and hypotheses

- RQ1: How often do conversions leak or hide rows? H1: wildcard and empty-value cases fail most.
- RQ2: Does automated checking catch errors reviewers miss? H2: yes, especially with overlapping rules.

## Method

Build 40 designs: single and multiple values, wildcards, unlisted values, blanks, hierarchies, multiple reduction fields and overlaps. Use synthetic users. Convert by hand, by template and with an LLM. Record visible row identifiers for every user. Test Power BI with accounts to which row-level security actually applies, because users with edit rights can bypass it. Ask a reviewer to inspect a sample without seeing test output.

## Analysis plan

A design fails on any leaked or wrongly hidden row. Report the two separately by pattern, with exact intervals.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Method (example numbers) | Leaking designs | Over-restricting designs | Fully correct |
| --- | --- | --- | --- |
| Hand | 5 | 4 | 31 |
| Template | 3 | 6 | 31 |
| LLM | 7 | 5 | 28 |

## Discussion plan

Publish a minimum set of release tests.

## Threats and ethics

Run only in an isolated environment with no real users or data. Object and column permissions need separate study. Report any product flaw privately to the vendor.

## Work plan

1. Check licences support the tests.
2. Build five designs end to end.
3. Scale and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
