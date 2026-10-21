/*
Program: 01 - set prototype
Difficulty: Easy
Feature: Object setPrototypeOf
Edition: ES2015
Concept: set prototype
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: set prototype.
*/

const x = {};
Object.setPrototypeOf(x, { a: 1 });
console.log(x.a);
/*
Expected Output:

1
*/
