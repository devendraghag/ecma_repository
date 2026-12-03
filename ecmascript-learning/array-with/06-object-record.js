/*
Program: 06 — replace object record
Difficulty: Medium
Feature: Array.with()
Concept: replace object record
What you will learn:
How to use Array.with() for this use case.
*/

const rows = [{ id: 1 }, { id: 2 }];
console.log(rows.with(1, { id: 20 })[1].id);

/*
Expected Output:

20
*/
