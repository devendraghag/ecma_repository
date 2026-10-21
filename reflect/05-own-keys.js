/*
Program: 05 - own keys
Difficulty: Medium
Feature: Reflect
Edition: ES2015
Concept: own keys
What you will learn:
Use explicit reflection operations with predictable return values. Focus: own keys.
*/

const key = Symbol("id");
const x = { a: 1, [key]: 2 };
console.log(Reflect.ownKeys(x).length);
/*
Expected Output:

2
*/
