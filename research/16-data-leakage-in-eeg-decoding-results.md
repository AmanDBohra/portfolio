# Data leakage in EEG decoding results

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We isolate how common splitting and preprocessing mistakes inflate EEG decoding accuracy. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

Adjacent windows share signal and noise. Random splitting can let a model recognise the recording instead of the mental task.

## Related work

Studies of leakage in machine-learning science and EEG benchmarking. Search carefully, since earlier replications may cover parts of this.

## Questions and hypotheses

- RQ1: How much does each mistake inflate accuracy? H1: random overlapping windows inflate most.
- RQ2: Are flexible models affected more? H2: neural models show larger gaps.

## Method

Use the datasets from studies 13 and 14. Define correct session-wise and subject-wise protocols. Introduce one fault at a time: overlapping windows across splits, normalisation on all data, feature selection before splitting and tuning on test data. Keep models, seeds and tuning budgets equal.

## Analysis plan

The outcome is leaky minus correct accuracy for each subject. Report paired differences, intervals and changes in model ranking.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Fault (example numbers) | Classical | Neural | Ranking changed |
| --- | --- | --- | --- |
| Overlapping windows | +14 | +21 | Yes |
| Global normalisation | +6 | +9 | No |
| Early selection | +4 | +7 | No |
| Test-set tuning | +8 | +12 | Yes |

## Discussion plan

Provide a short reporting checklist and runnable tests for split integrity.

## Threats and ethics

Two motor imagery datasets do not cover all EEG tasks. Present findings about protocols, not accusations about named authors.

## Work plan

1. Write split-integrity tests.
2. Run the correct baselines.
3. Inject faults and compare.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
