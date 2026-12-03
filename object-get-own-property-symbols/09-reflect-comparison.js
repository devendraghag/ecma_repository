/*
Program: 09 - Reflect comparison
Difficulty: Hard
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: Reflect comparison
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: Reflect comparison.
*/

const s = Symbol();
const x = { a: 1, [s]: 2 };
console.log(Reflect.ownKeys(x).length);
/*
Expected Output:

2
*/
