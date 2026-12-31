# Checking Section Access to row-level security conversion

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We test converted access rules by comparing the exact rows visible to each synthetic user in both tools. *Results are not yet available: no experiment has been run.*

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

| Method | Leaking designs | Over-restricting designs | Fully correct |
| --- | --- | --- | --- |
| Hand |  |  |  |
| Template |  |  |  |
| LLM |  |  |  |

## Discussion plan

Publish a minimum set of release tests.

## Threats and ethics

Run only in an isolated environment with no real users or data. Object and column permissions need separate study. Report any product flaw privately to the vendor.

## Work plan

1. Check licences support the tests.
2. Build five designs end to end.
3. Scale and analyse.

*AI assistance was used in drafting.*
