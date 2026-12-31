# Visual-level migration checks from screenshots

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether a vision model can find planted differences between an original dashboard and its migrated copy.

## Introduction

Numbers can reconcile while sort order, axis range or a filter differs on screen. People usually check this by eye.

## Related work

Review visual regression testing, chart understanding by vision models and screenshot comparison tools.

## Questions and hypotheses

- RQ1: Which fault types does a vision model find? H1: Missing elements are found more often than rounding or sort faults.
- RQ2: Does it beat pixel comparison? H2: It raises fewer false alarms when layouts differ.

## Method

Build dashboards on public data, make 200 screenshot pairs and plant known faults in half. Ask the model to list differences, and run a pixel-difference baseline.

## Analysis plan

Score found faults and false alarms by fault type against the planted list.

## What I will measure

Detection rate, false alarms per pair and cost per pair.

## Discussion plan

Say which checks can be automated and which still need a reviewer.

## Threats and ethics

Planted faults may be easier than real ones. Screen size and theme can change results. No employer or client data, code or project details will be used.

## Work plan

1. Build the dashboards and fault list.
2. Capture pairs and run both checkers.
3. Score by hand a sample and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
