/*
Program: 04 - bigint conversions
Difficulty: Medium
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: bigint conversions
What you will learn:
Show explicit primitive extraction and conversion methods across common ECMAScript built-ins. Focus: bigint conversions.
*/

const n = Object(12n);
console.log(n.toString(), n.valueOf());
/*
Expected Output:

12 12
*/
