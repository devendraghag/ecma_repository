/*
Program: 02 - no symbols
Difficulty: Easy
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: no symbols
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: no symbols.
*/

console.log(Object.getOwnPropertySymbols({ a: 1 }).length);
/*
Expected Output:

0
*/
