# Data leakage in EEG decoding results

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We isolate how common splitting and preprocessing mistakes inflate EEG decoding accuracy. *Results are not yet available: no experiment has been run.*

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

| Fault | Classical | Neural | Ranking changed |
| --- | --- | --- | --- |
| Overlapping windows |  |  |  |
| Global normalisation |  |  |  |
| Early selection |  |  |  |
| Test-set tuning |  |  |  |

## Discussion plan

Provide a short reporting checklist and runnable tests for split integrity.

## Threats and ethics

Two motor imagery datasets do not cover all EEG tasks. Present findings about protocols, not accusations about named authors.

## Work plan

1. Write split-integrity tests.
2. Run the correct baselines.
3. Inject faults and compare.

*AI assistance was used in drafting.*
