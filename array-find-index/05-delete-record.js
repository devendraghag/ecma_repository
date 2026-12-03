/*
Program: 05 — remove located item
Difficulty: Medium
Feature: Array.findIndex()
Concept: remove located item
What you will learn:
How to use Array.findIndex() for this specific use case.
*/

const values = [1, 2, 3];
const i = values.findIndex((v) => v === 2);
values.splice(i, 1);
console.log(values.join(","));

/*
Expected Output:

1,3
*/
