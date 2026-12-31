# Silent join fan-out in generated queries

**Aman Bohra · 31 December 2026**

## Abstract

We will count how often generated queries that look right double count after a join.

## Introduction

Joining tables at different grain inflates totals without any error message.

## Related work

Review SQL semantic errors, fan and chasm traps and query checking.

## Questions and hypotheses

- RQ1: How often does fan-out occur? H1: Often when two many-side tables meet.
- RQ2: Does a grain check catch it? H2: It catches most cases.

## Method

Create synthetic sales, returns and target tables with traps. Ask questions that need them, compare totals with reference queries and apply an automatic check of row counts before aggregation.

## Analysis plan

Report fan-out rate by model and schema hint, and check precision and recall.

## What I will measure

Fan-out rate, share caught and false alarms.

## Discussion plan

Recommend prompt hints and a guard to run before showing figures.

## Threats and ethics

Planted traps overstate frequency in ordinary questions. No employer or client data, code or project details will be used.

## Work plan

1. Build the schema and questions.
2. Implement the check.
3. Run and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
