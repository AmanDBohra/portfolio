# Detecting Indian personal data in pipelines

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We compare pattern, entity-model, LLM and hybrid detectors on synthetic English, Hindi, Marathi and mixed-language records. *Results are not yet available: no experiment has been run.*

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

| Detector | English | Hindi | Marathi | Mixed | Records per second |
| --- | --- | --- | --- | --- | --- |
| Patterns |  |  |  |  |  |
| Entity model |  |  |  |  |  |
| LLM |  |  |  |  |  |
| Hybrid |  |  |  |  |  |

## Discussion plan

Recommend layered detection and human review for high-risk fields.

## Threats and ethics

Templates cannot capture real variation. Publish no record that could point to a real person.

## Work plan

1. Define data types and labels.
2. Have native readers check samples.
3. Tune on development data, then test once.

*AI assistance was used in drafting.*
