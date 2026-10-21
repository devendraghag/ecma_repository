/*
Program: 01 - one symbol
Difficulty: Easy
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: one symbol
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: one symbol.
*/

const s = Symbol();
console.log(Object.getOwnPropertySymbols({ [s]: 1 }).length);
/*
Expected Output:

1
*/
