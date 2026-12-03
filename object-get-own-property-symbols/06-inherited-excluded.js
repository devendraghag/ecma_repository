/*
Program: 06 - inherited excluded
Difficulty: Medium
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: inherited excluded
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: inherited excluded.
*/

const s = Symbol();
console.log(Object.getOwnPropertySymbols(Object.create({ [s]: 1 })).length);
/*
Expected Output:

0
*/
