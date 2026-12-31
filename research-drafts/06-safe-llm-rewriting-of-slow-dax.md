# Safe LLM rewriting of slow DAX

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We evaluate whether LLMs can speed up DAX while keeping results identical, using an equivalence gate and controlled timing. *Results are not yet available: no experiment has been run.*

## Introduction

Performance advice often targets patterns such as iterating large tables or repeating expressions. A rewrite that changes blank handling can be faster and wrong.

## Related work

Review LLM code optimisation and query rewriting, plus established DAX performance guidance.

## Questions and hypotheses

- RQ1: How often is a rewrite both equivalent and faster? H1: fewer are both than are merely equivalent.
- RQ2: Does timing feedback help? H2: it improves speed without raising the equivalence rate.

## Method

Write 50 slow measures across five patterns at 1, 10 and 50 million rows, reducing sizes if hardware requires. Compare a rule-based rewriter, an LLM and an LLM given query timings. Check results on 30 held-out filter states. Time passing rewrites ten times each with cold and warm cache, in random order, using a tool such as DAX Studio.

## Analysis plan

Define faster as a median gain of at least 20% outside run-to-run noise. Report equivalence, median speed ratio and regressions by pattern and size.

## Results

| Method | Equivalent | Faster and equivalent | Slower | Median ratio |
| --- | --- | --- | --- | --- |
| Rules |  |  |  |  |
| LLM |  |  |  |  |
| LLM with timings |  |  |  |  |

## Discussion plan

Identify patterns safe to suggest automatically and those needing expert review.

## Threats and ethics

Local timings may not match shared capacity. Deliberately slow measures may be easier than real ones.

## Work plan

1. Confirm the data sizes the machine can hold.
2. Measure timing noise first.
3. Run rewrites, gate them, then time them.

*AI assistance was used in drafting.*
