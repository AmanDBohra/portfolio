# Do semantic-model descriptions reduce wrong measures?

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We test whether business descriptions help an LLM write correct DAX, or ask a needed question, when requests use ambiguous terms. *Results are not yet available: no experiment has been run.*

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

## Results

| Condition | Correct | Asked well | Stated guess | Silent guess |
| --- | --- | --- | --- | --- |
| Names only |  |  |  |  |
| Brief |  |  |  |  |
| Full |  |  |  |  |
| Ask instruction |  |  |  |  |

## Discussion plan

Weigh the maintenance effort of descriptions against errors avoided.

## Threats and ethics

Author-written requests may signal their ambiguity. If colleagues act as raters, explain the study and keep participation voluntary.

## Work plan

1. Draft requests and reference readings.
2. Have a second person challenge them.
3. Freeze, run and rate.

*AI assistance was used in drafting.*
