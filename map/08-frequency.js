/*
Program: 08 — frequency counting
Difficulty: Hard
Feature: Map
Concept: frequency counting
What you will learn:
How to use Map for this specific use case.
*/

const counts = new Map();
for (const x of ["a", "b", "a"]) counts.set(x, (counts.get(x) || 0) + 1);
console.log(counts.get("a"));

/*
Expected Output:

2
*/
