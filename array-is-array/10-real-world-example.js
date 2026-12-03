/*
Program: 10 - payload
Difficulty: Real-world / Interview
Feature: Array isArray
Edition: ES5
Concept: payload
What you will learn:
Distinguish actual arrays from array-like objects and typed arrays. Focus: payload.
*/

const x = { items: [1, 2] };
console.log(Array.isArray(x.items) ? x.items.length : 0);
/*
Expected Output:

2
*/
