/*
Program: 05 - inherited update
Difficulty: Medium
Feature: Object setPrototypeOf
Edition: ES2015
Concept: inherited update
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: inherited update.
*/

const p = { a: 1 };
const x = {};
Object.setPrototypeOf(x, p);
p.a = 9;
console.log(x.a);
/*
Expected Output:

9
*/
