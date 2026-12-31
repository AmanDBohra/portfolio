# Cost and speed of Delta table layout choices

**Aman Bohra · 31 December 2026**

## Abstract

We will compare partitioning, Z-ordering and liquid clustering on a mixed query workload.

## Introduction

Layout affects both query speed and write cost, and advice varies by workload.

## Related work

Review Delta Lake documentation and data layout studies.

## Questions and hypotheses

- RQ1: Which layout reads least data? H1: Clustering does well when filters vary.
- RQ2: What does it cost to maintain? H2: Gains for reads add write and optimise cost.

## Method

Load TPC-H or taxi data at two sizes. Run a fixed workload repeatedly with appends in between, clearing caches and recording versions and cluster size.

## Analysis plan

Report median and spread of time, bytes read and compute cost.

## What I will measure

Query time, bytes read, write time and cost per layout.

## Discussion plan

Give a decision table with its limits.

## Threats and ethics

Cloud variation and caching affect timing. Results date quickly. No employer or client data, code or project details will be used.

## Work plan

1. Script data and workload.
2. Run layouts in random order.
3. Analyse and publish scripts.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
