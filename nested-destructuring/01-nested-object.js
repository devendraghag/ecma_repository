/*
Program: 01 — nested object
Difficulty: Easy
Feature: Nested Destructuring
Concept: nested object
What you will learn:
How to use Nested Destructuring for this use case.
*/

const user = { address: { city: "Mumbai" } };
const {
    address: { city }
} = user;
console.log(city);

/*
Expected Output:

Mumbai
*/
