# Checking LLM translations from Qlik set analysis to DAX

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I haven’t tested the example DAX.

## Abstract

Moving reports from Qlik to Power BI requires rewriting set analysis expressions as DAX measures. A translation can run without error and still return wrong numbers. We propose a method that runs both versions under many filter selections and groupings and compares the results. Using a synthetic sales model and 100 expressions, we will compare rule-based conversion, single-attempt LLM translation, repeated attempts and error-guided repair. *I haven’t run this study yet, so any figures further down are only examples.*

**Keywords:** code translation, large language models, DAX, Qlik set analysis, semantic equivalence, BI migration

## 1. Introduction

Qlik set analysis defines which records an aggregation reads, partly independently of the user’s current selections. DAX expresses similar intent by changing the filter context. The two models differ enough that a formula can look right and behave wrongly.

For example, `Sum({1} Sales)` ignores user selections. A natural translation is `CALCULATE(SUM(Sales[Amount]), REMOVEFILTERS())`. This can match on a single total card, yet fail in a table by region, because `REMOVEFILTERS()` also removes the table’s own grouping.

Recent LLMs score well on writing DAX. Six models scored between 90% and 96% on [DAX LLM Benchmark v2](https://www.sqlbi.com/blog/marco/2026/10/27/dax-llm-benchmark-v2/). That benchmark tests DAX tasks, not fidelity to an existing Qlik expression.

We ask three questions:

1. **RQ1:** How often are LLM translations of set analysis wrong, and for which constructs?
2. **RQ2:** Does error-guided repair beat simply asking again with the same number of attempts?
3. **RQ3:** How many wrong translations does a single total-level check miss?

The intended contributions are a public set of paired expressions, an open equivalence checker and a taxonomy of translation errors.

## 2. Background and related work

### 2.1 Set analysis

A set expression combines identifiers, operators and field modifiers. The [Qlik syntax](https://help.qlik.com/en-us/cloud-services/Subsystems/Hub/Content/Sense_Hub/ChartFunctions/SetAnalysis/syntax-for-sets.htm) includes union, exclusion, intersection, value search and the element functions `P()` and `E()`, which return possible and excluded field values. These features do not map one to one onto DAX.

### 2.2 LLM code translation

[Yang et al. (2024)](https://arxiv.org/html/2404.14646v2) used generated test cases to guide and repair translations between Python, Java and C++. With GPT-3.5, their framework raised computational accuracy by 4.02% on average.

[Eniser et al. (2025)](https://arxiv.org/html/2405.11514v3) translated C and Go to Rust and checked behaviour by differential fuzzing. Feedback strategies raised success rates. However, restarting from scratch beat repair using counterexamples. We therefore include a restart baseline with an equal attempt budget.

### 2.3 LLMs and DAX

[DAX LLM Benchmark v2](https://www.sqlbi.com/blog/marco/2026/10/27/dax-llm-benchmark-v2/) runs generated code against expected results. It deliberately gives each model one attempt, without iteration.

### 2.4 Gap

Our initial web searches found vendor migration guides but no academic evaluation of set analysis to DAX translation. This is not a systematic review; a recorded search of Google Scholar, arXiv, IEEE Xplore and the ACM Digital Library is still to be done.

## 3. Method

### 3.1 Definition of equivalence

Let Q be a Qlik expression and D a DAX measure over the same data. For a selection state s and grouping g, both return one value per group. D passes if every group matches for every tested pair (s, g). Numbers match within a relative tolerance of 10⁻⁶. Blank, null, zero and missing groups are recorded separately.

Passing is evidence of equivalence on the tested states, not a proof.

### 3.2 Pipeline

The loop runs in this order: translate the Qlik expression (rules or LLM) into a candidate DAX measure; compare it with Qlik reference results under many selections and groupings; accept it if everything matches, otherwise report the mismatches and retry, up to five attempts.

The repair loop sees only a feedback set of states. Final scoring uses a separate held-out set, so a measure cannot pass by fitting the examples it was shown.

### 3.3 Conditions

| Condition | Translator | Attempts | What it receives after a failure |
| --- | --- | --- | --- |
| A: Rules | Hand-written patterns | 1 | Nothing |
| B: Single attempt | LLM | 1 | Nothing |
| C: Restart | LLM | Up to 5 | The original prompt again |
| D: Repair | LLM | Up to 5 | Failed state, expected and actual values |

C and D stop at the first candidate that passes the feedback set.

### 3.4 Example pair

| Qlik | Candidate DAX | Point to test |
| --- | --- | --- |
| `Sum({<Year={2025}>} Sales)` | `CALCULATE(SUM(Sales[Amount]), 'Date'[Year] = 2025)` | Other date selections must still apply |
| `Sum({1} Sales)` | `CALCULATE(SUM(Sales[Amount]), REMOVEFILTERS())` | Expected to fail under grouping |

## 4. Experimental design

### 4.1 Data

The data is a generated star schema: one sales table of 100,000 rows with date, customer, product and region tables. It includes missing keys, nulls, zero and negative amounts, and customers with no purchases in some years. The generator and random seed will be published.

### 4.2 Expression set

| Category | Construct | Count |
| --- | --- | --- |
| C1 | Single field filter | 15 |
| C2 | Identifiers and multiple filters | 15 |
| C3 | Set operators and modifier operators | 20 |
| C4 | Search strings and dollar-sign expansion | 20 |
| C5 | `P()` and `E()` | 15 |
| C6 | `Aggr()` combined with set analysis | 15 |
| **Total** | All six | **100** |

20 further expressions are used to write the rules and prompts, and are excluded from scoring.

### 4.3 Test states

Each expression is checked under 20 selection states, including no selection, single and multiple values, and conflicts with the set modifier. Each state uses four groupings: none, region, product and month. Ten states form the feedback set and ten are held out.

### 4.4 Models and settings

Use at least one commercial and one open-weight model. Record exact model names, dates, prompts, temperature and token cost. Run each LLM condition three times.

### 4.5 Measures and analysis

- **Pass rate:** share of expressions passing all held-out states, by condition and category.
- **Attempts and cost:** model calls and tokens per passing expression.
- **Missed errors:** wrong measures that pass the ungrouped, no-selection check.
- **Comparison of C and D:** an exact McNemar test on paired pass or fail, taking the majority of three runs, with 95% confidence intervals for the difference.

## 5. Results

I haven’t run these yet.

**Table 1. Held-out pass rate (%)**

*The numbers in this table are made-up examples, not measurements.*

| Category (example numbers) | A: Rules | B: Single | C: Restart | D: Repair |
| --- | --- | --- | --- | --- |
| C1 | 73 | 61 | 77 | 89 |
| C2 | 64 | 54 | 70 | 83 |
| C3 | 52 | 41 | 58 | 72 |
| C4 | 46 | 39 | 55 | 68 |
| C5 | 34 | 27 | 41 | 56 |
| C6 | 28 | 22 | 36 | 49 |
| All | 51 | 42 | 57 | 71 |

**Table 2. Effort**

*The numbers in this table are made-up examples, not measurements.*

| Measure (example numbers) | B: Single | C: Restart | D: Repair |
| --- | --- | --- | --- |
| Mean attempts | 1.0 | 2.3 | 2.0 |
| Tokens per passing expression | 1,450 | 2,600 | 2,900 |

**Table 3. Errors**

*The numbers in this table are made-up examples, not measurements.*

| Error type (example numbers) | Count | Missed by total-only check | Example |
| --- | --- | --- | --- |
| Grouping removed | 9 | 6 | Grouping lost with REMOVEFILTERS |
| Selection kept or overridden wrongly | 11 | 4 | Year selection overrides modifier |
| Set operator wrong | 8 | 3 | Exclusion read as intersection |
| Blank or null handling | 5 | 2 | Blank shown as zero |
| Syntax or runtime error | 4 | 0 | Unknown column name |

## 6. Discussion

To be written once there are results. It will address three points:

- Which constructs can be converted automatically, and which need human review.
- Whether repair is worth its cost compared with restarting.
- How many selections and groupings a migration team should test before sign-off.

## 7. Threats to validity

- Synthetic data and hand-written expressions may not reflect production applications.
- One star schema does not cover Qlik models with circular or synthetic-key structures.
- Sampled states can miss differences.
- Models may have seen similar public examples.
- Commercial model behaviour changes over time, which limits repeatability.

## 8. Ethics and disclosure

The study uses no employer or client data, code or project details.

## 9. Conclusion

This study tests whether LLM translations of Qlik set analysis return the same numbers, not merely plausible DAX.

## References

1. Eniser, H. F. et al. (2025). [Towards Translating Real-World Code with LLMs: A Study of Translating to Rust](https://arxiv.org/html/2405.11514v3). arXiv:2405.11514v3.
2. Yang, Z. et al. (2024). [Exploring and Unleashing the Power of Large Language Models in Automated Code Translation](https://arxiv.org/html/2404.14646v2). Proc. ACM Softw. Eng. 1 (FSE). doi:10.1145/3660778.
3. Russo, M. (2026). [DAX LLM Benchmark v2](https://www.sqlbi.com/blog/marco/2026/10/27/dax-llm-benchmark-v2/). SQLBI.
4. Qlik. [Syntax for set expressions](https://help.qlik.com/en-us/cloud-services/Subsystems/Hub/Content/Sense_Hub/ChartFunctions/SetAnalysis/syntax-for-sets.htm). Qlik Cloud Help, accessed 31 December 2026.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
