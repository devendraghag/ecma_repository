/*
Program: 09 - prototype key
Difficulty: Hard
Feature: JSON parse
Edition: ES5
Concept: prototype key
What you will learn:
Parse structured data and transform or delete values with a reviver. Focus: prototype key.
*/

const x = JSON.parse('{"__proto__":{"flag":true}}');
console.log(
    Object.hasOwn(x, "__proto__"),
    Object.getPrototypeOf(x) === Object.prototype
);
/*
Expected Output:

true true
*/
