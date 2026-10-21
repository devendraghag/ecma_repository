/*
Program: 05 - strings excluded
Difficulty: Medium
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: strings excluded
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: strings excluded.
*/

const s = Symbol();
const x = { a: 1, [s]: 2 };
console.log(Object.keys(x).length, Object.getOwnPropertySymbols(x).length);
/*
Expected Output:

1 1
*/
