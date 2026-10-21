/*
Program: 03 — array inside object
Difficulty: Easy
Feature: Nested Destructuring
Concept: array inside object
What you will learn:
How to use Nested Destructuring for this use case.
*/

const data = { items: ["A", "B"] };
const {
    items: [first]
} = data;
console.log(first);

/*
Expected Output:

A
*/
