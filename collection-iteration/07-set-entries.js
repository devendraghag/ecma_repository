/*
Program: 07 - set entries
Difficulty: Hard
Feature: Map and Set Iteration APIs
Edition: ES2015
Concept: set entries
What you will learn:
Inspect keys, values, entries, forEach arguments, clearing, and insertion order. Focus: set entries.
*/

console.log(JSON.stringify([...new Set([1, 2]).entries()]));
/*
Expected Output:

[[1,1],[2,2]]
*/
