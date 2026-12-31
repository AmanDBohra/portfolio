# Fewer EEG channels for low-cost headsets

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

We study the accuracy cost of using fewer electrodes for motor imagery and whether selected sets work for unseen people. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

Fewer channels shorten setup and lower cost. A set chosen using test subjects would overstate performance.

## Related work

EEG channel selection, the PhysioNet resource (Goldberger and colleagues, 2000) and BCI2000 (Schalk and colleagues, 2004).

## Questions and hypotheses

- RQ1: What is the smallest acceptable set? H1: central sites retain much of the information.
- RQ2: Do data-driven sets transfer? H2: their advantage over anatomical sets shrinks on unseen people.

## Method

Use the PhysioNet motor movement and imagery data: 109 subjects, 64 channels. Analyse imagery runs only. Check for irregular recordings before fixing exclusions. Compare anatomical and training-ranked sets of 3, 8, 16, 32 and 64 channels with subject-grouped cross-validation. Set an acceptable loss of five balanced-accuracy points in advance.

## Analysis plan

Report per-subject distributions, non-inferiority against 64 channels and overlap of selected channels across folds.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Set (example numbers) | Anatomical | Data-driven | Within margin |
| --- | --- | --- | --- |
| 3 | 58 | 61 | No |
| 8 | 66 | 69 | No |
| 16 | 70 | 73 | Yes |
| 32 | 73 | 74 | Yes |
| 64 | 74 | 74 | Yes |

## Discussion plan

Recommend sets to test on real hardware, without claiming headset performance.

## Threats and ethics

Laboratory gel electrodes differ from consumer sensors. Make no medical claim.

## Work plan

1. Audit the recordings.
2. Fix the pipeline and margin.
3. Evaluate sets and report subjects who do poorly.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
