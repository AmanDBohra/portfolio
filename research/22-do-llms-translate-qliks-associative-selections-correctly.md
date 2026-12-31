# Do LLMs translate Qlik's associative selections correctly?

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether generated DAX returns the same totals as Qlik when selections travel through a data model, where the two tools filter differently.

## Introduction

Qlik associates fields in every direction, while Power BI filters along defined relationships. A measure can match with no selection and differ once a user clicks.

## Related work

Review work on Qlik's associative model, DAX filter propagation and execution-based checks of translated code.

## Questions and hypotheses

- RQ1: How often do generated measures differ from Qlik under selections? H1: They differ far more often than under no selection.
- RQ2: Which model features cause the gaps? H2: Many-to-many links and missing keys cause most of them.

## Method

Build one synthetic model in both tools with deliberate missing keys and a many-to-many table. Apply 50 recorded selection states and export every measure from both. Compare cell by cell with a stated rounding tolerance.

## Analysis plan

Report match rates by model feature and by selection type, with bootstrap intervals over measures.

## What I will measure

Share of selection states that match, the model features behind mismatches, and the worst differences.

## Discussion plan

Suggest the relationship settings and tests a migration team should check first.

## Threats and ethics

A synthetic model may be simpler than real ones. Mistakes in building the two models could look like translation faults. No employer or client data, code or project details will be used.

## Work plan

1. Build and reconcile the model with no selection.
2. Record the selection states and generate measures.
3. Compare, classify mismatches and write up.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
