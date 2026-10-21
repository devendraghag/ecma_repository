/*
Program: 04 — computed expression key
Difficulty: Medium
Feature: Enhanced Object Literals
Concept: computed expression key
What you will learn:
How to use Enhanced Object Literals for this specific use case.
*/

const prefix = "user";
const obj = { [`${prefix}Id`]: 101 };
console.log(obj.userId);

/*
Expected Output:

101
*/
