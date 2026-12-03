/*
Program: 05 - identity
Difficulty: Medium
Feature: Equality and Comparison
Edition: ES1+
Concept: identity
What you will learn:
Distinguish coercion, strict equality, reference identity, and ordering. Focus: identity.
*/

const a = {},
    b = {};
console.log(a === b, a === a);
/*
Expected Output:

false true
*/
