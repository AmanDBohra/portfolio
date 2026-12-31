# Detecting breaking changes before deployment

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether lineage plus sample execution can flag changes that will alter reports.

## Introduction

A harmless looking change to a source table can change a headline figure.

## Related work

Review change impact analysis, data lineage and data diff tools.

## Questions and hypotheses

- RQ1: Does adding execution improve on lineage alone? H1: Yes, precision rises greatly.
- RQ2: How small can the sample be? H2: Small samples miss rare value changes.

## Method

Seed known changes into a synthetic pipeline and run lineage-only, execution and combined detectors.

## Analysis plan

Report precision and recall by change type.

## What I will measure

Changes caught, false warnings and run time.

## Discussion plan

Recommend a pre-deployment gate.

## Threats and ethics

Seeded changes may be easier than real ones. No employer or client data, code or project details will be used.

## Work plan

1. Build pipeline and changes.
2. Implement detectors.
3. Evaluate.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
