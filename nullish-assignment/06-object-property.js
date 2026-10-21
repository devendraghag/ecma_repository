/*
Program: 06 — default property only when nullish
Difficulty: Medium
Feature: Nullish Assignment ??=
Concept: default property only when nullish
What you will learn:
How to use Nullish Assignment ??= for this use case.
*/

const cfg = { timeout: null };
cfg.timeout ??= 5000;
console.log(cfg.timeout);

/*
Expected Output:

5000
*/
