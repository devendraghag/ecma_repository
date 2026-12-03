/*
Program: 06 - unsupported array
Difficulty: Medium
Feature: JSON stringify Options
Edition: ES5
Concept: unsupported array
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: unsupported array.
*/

console.log(JSON.stringify([undefined, function () {}, Symbol("x")]));
/*
Expected Output:

[null,null,null]
*/
