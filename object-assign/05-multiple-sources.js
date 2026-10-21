/*
Program: 05 — multiple sources
Difficulty: Medium
Feature: Object.assign()
Concept: multiple sources
What you will learn:
How to use Object.assign() for this specific use case.
*/

const result = Object.assign({}, { a: 1 }, { b: 2 }, { c: 3 });
console.log(Object.keys(result).join(","));

/*
Expected Output:

a,b,c
*/
