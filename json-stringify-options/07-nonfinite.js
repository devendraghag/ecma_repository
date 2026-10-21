/*
Program: 07 - nonfinite
Difficulty: Hard
Feature: JSON stringify Options
Edition: ES5
Concept: nonfinite
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: nonfinite.
*/

console.log(JSON.stringify([NaN, Infinity, -Infinity]));
/*
Expected Output:

[null,null,null]
*/
