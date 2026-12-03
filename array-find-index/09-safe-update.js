/*
Program: 09 — guard -1
Difficulty: Hard
Feature: Array.findIndex()
Concept: guard -1
What you will learn:
How to use Array.findIndex() for this specific use case.
*/

const values = [1, 2];
const i = values.findIndex((v) => v === 9);
console.log(i === -1 ? "NOT_FOUND" : "FOUND");

/*
Expected Output:

NOT_FOUND
*/
