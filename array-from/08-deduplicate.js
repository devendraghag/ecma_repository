/*
Program: 08 — Set + Array.from
Difficulty: Hard
Feature: Array.from()
Concept: Set + Array.from
What you will learn:
How to use Array.from() for this specific use case.
*/

console.log(Array.from(new Set(["a", "a", "b"])).join(","));

/*
Expected Output:

a,b
*/
