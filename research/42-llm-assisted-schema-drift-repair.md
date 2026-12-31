# LLM-assisted schema drift repair

**Aman Bohra · 31 December 2026**

## Abstract

We will test which upstream schema changes an LLM can repair safely in a pipeline.

## Introduction

A renamed or split column can stop a load or quietly corrupt it.

## Related work

Review schema evolution and automated program repair.

## Questions and hypotheses

- RQ1: Which drift types are fixed correctly? H1: Renames more than splits or meaning changes.
- RQ2: Do tests stop bad patches? H2: They stop most failures but miss some silent ones.

## Method

Inject scripted drift into a public dataset. Give the model the error and new schema, apply its patch in isolation and compare output with a reference.

## Analysis plan

Classify patches as correct, failing or silently wrong.

## What I will measure

Outcome shares by drift type and what tests missed.

## Discussion plan

Say which patches may be automatic and which need approval.

## Threats and ethics

Scripted drift is simpler than real change. No employer or client data, code or project details will be used.

## Work plan

1. Build the pipeline and drift scripts.
2. Generate patches.
3. Validate and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
