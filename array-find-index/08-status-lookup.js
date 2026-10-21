/*
Program: 08 — find state position
Difficulty: Hard
Feature: Array.findIndex()
Concept: find state position
What you will learn:
How to use Array.findIndex() for this specific use case.
*/

const steps = ["NEW", "PAID", "SHIPPED"];
console.log(steps.findIndex((s) => s === "SHIPPED"));

/*
Expected Output:

2
*/
