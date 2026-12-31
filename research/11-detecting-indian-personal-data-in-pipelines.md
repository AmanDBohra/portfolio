# Detecting Indian personal data in pipelines

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We compare pattern, entity-model, LLM and hybrid detectors on synthetic English, Hindi, Marathi and mixed-language records. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

Personal data hides in remarks fields and mixed scripts. Missing it risks exposure; over-flagging blocks useful data.

## Related work

Privacy entity recognition, Microsoft Presidio and Indian-language named-entity resources.

## Questions and hypotheses

- RQ1: How does accuracy vary? H1: names and addresses in mixed text are hardest.
- RQ2: What does a hybrid cost? H2: it gains recall with lower throughput than patterns.

## Method

Generate 5,000 records with exact span labels. ID-like strings must copy the format but be constructed not to match issued identifiers. If real checksum rules are deliberately broken, state how that affects detectors that validate checksums. Include hard negatives such as order numbers. Split by template and name list, not by record.

## Analysis plan

Score exact and overlapping spans by type and language. Report recall first for high-risk types. Measure throughput on fixed hardware. Run any hosted model on synthetic text only.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Detector (example numbers) | English | Hindi | Marathi | Mixed | Records per second |
| --- | --- | --- | --- | --- | --- |
| Patterns | 0.72 | 0.55 | 0.53 | 0.48 | 5200 |
| Entity model | 0.81 | 0.70 | 0.68 | 0.59 | 310 |
| LLM | 0.88 | 0.80 | 0.77 | 0.71 | 12 |
| Hybrid | 0.92 | 0.85 | 0.83 | 0.78 | 45 |

## Discussion plan

Recommend layered detection and human review for high-risk fields.

## Threats and ethics

Templates cannot capture real variation. Publish no record that could point to a real person.

## Work plan

1. Define data types and labels.
2. Have native readers check samples.
3. Tune on development data, then test once.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
