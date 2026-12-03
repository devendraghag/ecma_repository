/*
Program: 06 — generate numeric sequence
Difficulty: Medium
Feature: Array.from()
Concept: generate numeric sequence
What you will learn:
How to use Array.from() for this specific use case.
*/

console.log(Array.from({ length: 5 }, (_, i) => i + 1).join(","));

/*
Expected Output:

1,2,3,4,5
*/
