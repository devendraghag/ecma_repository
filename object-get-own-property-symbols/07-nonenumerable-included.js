/*
Program: 07 - nonenumerable included
Difficulty: Hard
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: nonenumerable included
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: nonenumerable included.
*/

const s = Symbol();
const x = Object.defineProperty({}, s, { value: 1 });
console.log(Object.getOwnPropertySymbols(x).length);
/*
Expected Output:

1
*/
