# Small models for one company-style schema

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether a small fine-tuned model can match a large model on one fixed schema.

## Introduction

A single organisation asks about the same tables. A smaller model may be cheaper and keep data local.

## Related work

Review fine-tuning for text-to-SQL and synthetic training data.

## Questions and hypotheses

- RQ1: Can the small model match accuracy? H1: It comes close on common question types.
- RQ2: Where does it fail? H2: On rare combinations.

## Method

Generate question and query pairs for a public schema, filtered by execution. Fine-tune a small open model and test both on questions written by hand and never used in generation.

## Analysis plan

Compare accuracy, latency and cost per 1,000 questions.

## What I will measure

Accuracy by question type, delay, cost and training effort.

## Discussion plan

State the question volume at which fine-tuning pays off.

## Threats and ethics

Hand-written tests by one author may be narrow. No employer or client data, code or project details will be used.

## Work plan

1. Write the test set first.
2. Generate data and train.
3. Evaluate and price.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
