/*
Program: 03 - key identity
Difficulty: Easy
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: key identity
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: key identity.
*/

const s = Symbol();
console.log(Object.getOwnPropertySymbols({ [s]: 1 })[0] === s);
/*
Expected Output:

true
*/
