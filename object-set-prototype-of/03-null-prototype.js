/*
Program: 03 - null prototype
Difficulty: Easy
Feature: Object setPrototypeOf
Edition: ES2015
Concept: null prototype
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: null prototype.
*/

const x = {};
Object.setPrototypeOf(x, null);
console.log(Object.getPrototypeOf(x));
/*
Expected Output:

null
*/
