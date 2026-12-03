/*
Program: 08 - same allowed
Difficulty: Hard
Feature: Object setPrototypeOf
Edition: ES2015
Concept: same allowed
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: same allowed.
*/

const p = {};
const x = Object.preventExtensions(Object.create(p));
console.log(Object.setPrototypeOf(x, p) === x);
/*
Expected Output:

true
*/
