# Converting legacy SQL procedures to PySpark

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether LLM conversions of stored procedures return identical rows.

## Introduction

Cursors, merges and null logic make conversion risky even when code runs.

## Related work

Review SQL to Spark migration and LLM code translation.

## Questions and hypotheses

- RQ1: Which constructs convert correctly? H1: Set-based queries more than cursors and merges.
- RQ2: Do edge-case data find more errors? H2: Yes, more than typical data.

## Method

Write 40 procedures covering the constructs, convert them, and run source and target on typical and edge-case data.

## Analysis plan

Compare rows, types and ordering rules; report match rate by construct.

## What I will measure

Match rate, failure types and repair effort.

## Discussion plan

List constructs needing manual rewrite.

## Threats and ethics

Invented procedures may be shorter than real ones. No employer or client data, code or project details will be used.

## Work plan

1. Write procedures and data.
2. Convert and run.
3. Compare and classify.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
