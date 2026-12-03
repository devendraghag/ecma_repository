/*
Program: 10 - payload
Difficulty: Real-world / Interview
Feature: JSON parse
Edition: ES5
Concept: payload
What you will learn:
Parse structured data and transform or delete values with a reviver. Focus: payload.
*/

const x = JSON.parse('{"items":[1,2]}');
console.log(Array.isArray(x.items) ? x.items.length : "INVALID");
/*
Expected Output:

2
*/
