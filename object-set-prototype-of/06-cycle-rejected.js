/*
Program: 06 - cycle rejected
Difficulty: Medium
Feature: Object setPrototypeOf
Edition: ES2015
Concept: cycle rejected
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: cycle rejected.
*/

const x = {};
try {
    Object.setPrototypeOf(x, x);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
