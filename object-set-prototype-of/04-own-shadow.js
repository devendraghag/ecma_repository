/*
Program: 04 - own shadow
Difficulty: Medium
Feature: Object setPrototypeOf
Edition: ES2015
Concept: own shadow
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: own shadow.
*/

const x = { a: 2 };
Object.setPrototypeOf(x, { a: 1 });
console.log(x.a);
/*
Expected Output:

2
*/
