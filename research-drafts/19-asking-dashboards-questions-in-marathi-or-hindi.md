# Asking dashboards questions in Marathi or Hindi

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified. This study involves people: it needs ethics review where required, informed consent, verifiable guardian consent for minors and a check of duties under India’s data protection law before any data is collected.

## Abstract

We measure the accuracy gap between English and Marathi, Hindi and mixed-language analytics questions. *Results are not yet available: no experiment has been run.*

## Introduction

People often mix English field names with another language. Literal translation can lose local meanings of business terms.

## Related work

Multilingual and cross-lingual text-to-SQL, code-switching and Indian-language benchmarks.

## Questions and hypotheses

- RQ1: How large is the gap? H1: accuracy is lower than in English.
- RQ2: What reduces it? H2: a bilingual glossary helps schema linking.

## Method

Define 100 information needs on a synthetic dataset. Fluent speakers write each in English, Marathi, Hindi and mixed form from a neutral description, reducing word-for-word translation. A second speaker checks meaning. Compare direct querying, glossary support and translate-then-query.

## Analysis plan

Score results by execution. Use a mixed model with information need and writer as random effects. Classify errors as language understanding, schema linking or query logic.

## Results

| Method | English | Marathi | Hindi | Mixed |
| --- | --- | --- | --- | --- |
| Direct |  |  |  |  |
| Glossary |  |  |  |  |
| Translate first |  |  |  |  |

## Discussion plan

Give design advice on clarification and glossaries.

## Threats and ethics

Few writers cannot represent regional variation. Credit and consent contributors; collect no unneeded personal detail.

## Work plan

1. Write information needs and reference queries.
2. Collect and verify wording.
3. Run and label errors.

*AI assistance was used in drafting.*
