/*
Program: 06 — nested alias
Difficulty: Medium
Feature: Nested Destructuring
Concept: nested alias
What you will learn:
How to use Nested Destructuring for this use case.
*/

const user = { profile: { name: "A" } };
const {
    profile: { name: userName }
} = user;
console.log(userName);

/*
Expected Output:

A
*/
