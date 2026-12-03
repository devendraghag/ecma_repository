/*
Program: 05 - undefined object
Difficulty: Medium
Feature: JSON stringify Options
Edition: ES5
Concept: undefined object
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: undefined object.
*/

console.log(JSON.stringify({ a: undefined, b: 1 }));
/*
Expected Output:

{"b":1}
*/
