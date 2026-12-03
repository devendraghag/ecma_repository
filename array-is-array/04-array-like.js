/*
Program: 04 - array like
Difficulty: Medium
Feature: Array isArray
Edition: ES5
Concept: array like
What you will learn:
Distinguish actual arrays from array-like objects and typed arrays. Focus: array like.
*/

console.log(Array.isArray({ 0: "A", length: 1 }));
/*
Expected Output:

false
*/
