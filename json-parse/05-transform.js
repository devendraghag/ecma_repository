/*
Program: 05 - transform
Difficulty: Medium
Feature: JSON parse
Edition: ES5
Concept: transform
What you will learn:
Parse structured data and transform or delete values with a reviver. Focus: transform.
*/

const x = JSON.parse('{"price":100}', (k, v) => (k === "price" ? v * 2 : v));
console.log(x.price);
/*
Expected Output:

200
*/
