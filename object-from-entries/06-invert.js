/*
Program: 06 — swap key/value
Difficulty: Medium
Feature: Object.fromEntries()
Concept: swap key/value
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const obj = Object.fromEntries(
    Object.entries({ a: "x", b: "y" }).map(([k, v]) => [v, k])
);
console.log(obj.x);

/*
Expected Output:

a
*/
