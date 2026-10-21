/*
Program: 04 - read value
Difficulty: Medium
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: read value
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: read value.
*/

const s = Symbol();
const x = { [s]: 7 };
console.log(x[Object.getOwnPropertySymbols(x)[0]]);
/*
Expected Output:

7
*/
