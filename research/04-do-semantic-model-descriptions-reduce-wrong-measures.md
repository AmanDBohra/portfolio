# Do semantic-model descriptions reduce wrong measures?

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether business descriptions help an LLM write correct DAX, or ask a needed question, when requests use ambiguous terms.

## Introduction

Terms such as revenue, active customer or last quarter admit several readings. A valid measure can answer the wrong one with full confidence.

## Related work

Review ambiguity handling in text-to-SQL and natural-language analytics. DAX benchmarks measure code writing and are a useful contrast.

## Questions and hypotheses

- RQ1: Do descriptions raise correctness on clear requests? H1: yes, mostly for poorly named fields.
- RQ2: Do they change clarification behaviour? H2: full definitions reduce both wrong guesses and unnecessary questions.

## Method

Build one retail model and 80 requests: 50 clear and 30 ambiguous. For each ambiguous request, list the valid readings in advance. Test names only, one-line descriptions and full definitions with examples. Include a fourth condition that only instructs the model to ask when unsure, to separate instruction effects from metadata effects. Randomise order and use a fresh session per request.

## Analysis plan

Score clear requests by results on several filter states. Two raters label responses to ambiguous ones as asked well, guessed with stated assumption, or guessed silently. Report Cohen’s kappa and use a mixed model with request as a random effect.

## What I will measure

The share of correct measures, well-asked clarifications, stated guesses and silent guesses under each of the four description conditions.

## Discussion plan

Weigh the maintenance effort of descriptions against errors avoided.

## Threats and ethics

Author-written requests may signal their ambiguity. If colleagues act as raters, explain the study and keep participation voluntary.

## Work plan

1. Draft requests and reference readings.
2. Have a second person challenge them.
3. Freeze, run and rate.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
