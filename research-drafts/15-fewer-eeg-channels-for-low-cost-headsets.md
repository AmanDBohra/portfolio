# Fewer EEG channels for low-cost headsets

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We study the accuracy cost of using fewer electrodes for motor imagery and whether selected sets work for unseen people. *Results are not yet available: no experiment has been run.*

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

| Set | Anatomical | Data-driven | Within margin |
| --- | --- | --- | --- |
| 3 |  |  |  |
| 8 |  |  |  |
| 16 |  |  |  |
| 32 |  |  |  |
| 64 |  |  |  |

## Discussion plan

Recommend sets to test on real hardware, without claiming headset performance.

## Threats and ethics

Laboratory gel electrodes differ from consumer sensors. Make no medical claim.

## Work plan

1. Audit the recordings.
2. Fix the pipeline and margin.
3. Evaluate sets and report subjects who do poorly.

*AI assistance was used in drafting.*
