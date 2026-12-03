/*
Program: 04 — delete value
Difficulty: Medium
Feature: Set
Concept: delete value
What you will learn:
How to use Set for this specific use case.
*/

const set = new Set([1, 2]);
set.delete(1);
console.log([...set].join(","));

/*
Expected Output:

2
*/
