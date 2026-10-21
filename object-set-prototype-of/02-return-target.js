/*
Program: 02 - return target
Difficulty: Easy
Feature: Object setPrototypeOf
Edition: ES2015
Concept: return target
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: return target.
*/

const x = {};
console.log(Object.setPrototypeOf(x, {}) === x);
/*
Expected Output:

true
*/
