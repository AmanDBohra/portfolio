# Repairing a wrong translation using the failing result

**Aman Bohra · 31 December 2026**

## Abstract

We will compare three ways of asking an LLM to fix a measure that returns wrong numbers: retrying, giving an error message and showing the mismatched rows.

## Introduction

A translated measure that runs but disagrees with the source is the costly case. It is unclear which feedback helps a model correct it.

## Related work

Review program repair with test feedback, counterexample-guided synthesis and LLM code translation.

## Questions and hypotheses

- RQ1: Do mismatched rows fix more measures than a blind retry? H1: Yes, at the same number of rounds.
- RQ2: Which error types resist repair? H2: Filter context errors resist more than syntax errors.

## Method

Grow the 10 pilot expressions to 100. For each failing translation, run the three feedback styles for up to three rounds with the same model and settings. Check each result by execution on data not shown to the model.

## Analysis plan

Compare fix rates with a paired test per expression and report token cost per fix.

## What I will measure

Measures fixed per round, by feedback style and error type, and tokens used.

## Discussion plan

Advise when to stop retrying and hand the measure to a person.

## Threats and ethics

A model may hard-code the rows it is shown, so hidden test states are needed. Results may not carry over to other models. No employer or client data, code or project details will be used.

## Work plan

1. Extend the expression set.
2. Run the three repair loops.
3. Check on hidden states and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
