/*
Program: 05 - local distinct
Difficulty: Medium
Feature: globalThis
Edition: ES2020
Concept: local distinct
What you will learn:
Access the global object consistently while distinguishing local and module bindings. Focus: local distinct.
*/

const courseLocal = 7;
console.log(Object.hasOwn(globalThis, "courseLocal"));
/*
Expected Output:

false
*/
