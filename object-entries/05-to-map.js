/*
Program: 05 — object to Map
Difficulty: Medium
Feature: Object.entries()
Concept: object to Map
What you will learn:
How to use Object.entries() for this specific use case.
*/

const map = new Map(Object.entries({ a: 1, b: 2 }));
console.log(map.get("b"));

/*
Expected Output:

2
*/
