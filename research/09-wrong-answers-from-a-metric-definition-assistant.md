# Wrong answers from a metric-definition assistant

**Aman Bohra · 31 December 2026**

## Abstract

We will test how retrieval design affects wrong, mixed and outdated answers from an assistant over a metric glossary.

## Introduction

Organisations often keep several similar definitions of one metric. An assistant that blends them gives a confident answer no owner would approve.

## Related work

Retrieval-augmented generation (Lewis and colleagues, 2020), faithfulness evaluation and abstention research.

## Questions and hypotheses

- RQ1: How often are definitions mixed or invented? H1: errors concentrate on near duplicates.
- RQ2: Do safeguards help? H2: version filtering cuts outdated answers; a decline option cuts invented ones but raises refusals.

## Method

Write 200 fictional definitions with owners, versions and regional variants. Ask 150 questions: 110 answerable and 40 not. Compare keyword, embedding and hybrid retrieval, each with and without version filtering, and with and without permission to decline. Keep chunking and generator fixed.

## Analysis plan

Measure retrieval recall at five. Classify answers as correct, partly correct, mixed, outdated, invented or declined. Two raters grade a random third; report agreement. Compare paired answers with McNemar’s test.

## What I will measure

The share of correct, mixed, outdated, invented and declined answers for keyword, embedding and hybrid retrieval, with and without safeguards.

## Discussion plan

Discuss the trade-off between helpfulness and refusal.

## Threats and ethics

Synthetic text is cleaner than real documentation. Do not reuse internal glossaries.

## Work plan

1. Write the glossary and answer key.
2. Test retrieval alone.
3. Add generation and grade.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
