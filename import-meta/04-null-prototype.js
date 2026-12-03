/*
Program: 04 - null prototype
Difficulty: Medium
Feature: import.meta
Edition: ES2020
Concept: null prototype
What you will learn:
Inspect module metadata without assuming nonstandard host fields exist. Focus: null prototype.
*/

console.log(Object.getPrototypeOf(import.meta));
/*
Expected Output:

null
*/
