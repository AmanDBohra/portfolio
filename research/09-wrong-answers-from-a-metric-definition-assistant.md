# Wrong answers from a metric-definition assistant

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We test how retrieval design affects wrong, mixed and outdated answers from an assistant over a metric glossary. *I haven’t run this study yet, so any figures further down are only examples.*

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

## Results

*The numbers in this table are made-up examples, not measurements.*

| Setup (example numbers) | Correct | Mixed | Outdated | Invented | Declined |
| --- | --- | --- | --- | --- | --- |
| Keyword | 58 | 17 | 14 | 8 | 3 |
| Embedding | 63 | 15 | 13 | 7 | 2 |
| Hybrid | 70 | 13 | 10 | 5 | 2 |
| Hybrid with safeguards | 74 | 6 | 3 | 3 | 14 |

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
