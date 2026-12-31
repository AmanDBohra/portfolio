# Backfills without double counting

**Aman Bohra · 31 December 2026**

## Abstract

We will compare backfill methods while new data keeps arriving.

## Introduction

Reloading history during live loads can count rows twice or leave gaps.

## Related work

Review reprocessing patterns, partition overwrite and transactional writes.

## Questions and hypotheses

- RQ1: Which methods stay correct during concurrent loads? H1: Partition replacement with a fixed cut-off.
- RQ2: Which are visible to readers as wrong for a time? H2: Delete then insert without a transaction.

## Method

Run each method against a live synthetic stream and query totals throughout.

## Analysis plan

Record incorrect totals and their duration.

## What I will measure

Wrong readings, time wrong and runtime.

## Discussion plan

Publish a safe backfill checklist.

## Threats and ethics

Timing effects vary between runs, so many repeats are needed. No employer or client data, code or project details will be used.

## Work plan

1. Build the stream.
2. Implement methods.
3. Run and record.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
