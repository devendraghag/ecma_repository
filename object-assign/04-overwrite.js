/*
Program: 04 — later source overwrites
Difficulty: Medium
Feature: Object.assign()
Concept: later source overwrites
What you will learn:
How to use Object.assign() for this specific use case.
*/

const obj = Object.assign({}, { role: "USER" }, { role: "ADMIN" });
console.log(obj.role);

/*
Expected Output:

ADMIN
*/
