/*
Program: 05 — multiple conditions
Difficulty: Medium
Feature: Array.find()
Concept: multiple conditions
What you will learn:
How to use Array.find() for this specific use case.
*/

const items = [
    { stock: 0, active: true },
    { stock: 2, active: true }
];
console.log(items.find((x) => x.active && x.stock > 0).stock);

/*
Expected Output:

2
*/
