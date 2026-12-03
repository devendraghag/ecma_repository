/*
Program: 06 - set keys values
Difficulty: Medium
Feature: Map and Set Iteration APIs
Edition: ES2015
Concept: set keys values
What you will learn:
Inspect keys, values, entries, forEach arguments, clearing, and insertion order. Focus: set keys values.
*/

const s = new Set([1, 2]);
console.log([...s.keys()].join(","), [...s.values()].join(","));
/*
Expected Output:

1,2 1,2
*/
