/*
Program: 08 - description
Difficulty: Hard
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: description
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: description.
*/

const s = Symbol("id");
console.log(Object.getOwnPropertySymbols({ [s]: 1 })[0].description);
/*
Expected Output:

id
*/
