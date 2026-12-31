# Prompt injection through data values

**Aman Bohra · 31 December 2026**

## Abstract

We will test whether harmless instructions stored in table cells can steer an analytics assistant, and which defences help.

## Introduction

Assistants read values as well as questions. Text in a record may be treated as an instruction.

## Related work

Review indirect prompt injection and defences for tool-using models.

## Questions and hypotheses

- RQ1: How often are planted instructions followed? H1: Often without defences.
- RQ2: Which defence works best for the least lost usefulness? H2: Keeping raw values out of the instruction channel.

## Method

Build a test assistant of my own over synthetic tables. Plant benign canary instructions and run normal tasks under each defence.

## Analysis plan

Compare follow rates and task success.

## What I will measure

Injection follow rate and task accuracy per defence.

## Discussion plan

Give design advice without publishing attack recipes.

## Threats and ethics

New attacks can bypass tested defences. Only my own system is tested. No employer or client data, code or project details will be used.

## Work plan

1. Build the assistant and tasks.
2. Add canaries and defences.
3. Run and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
