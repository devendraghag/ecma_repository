/*
Program: 04 - boolean conversions
Difficulty: Medium
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: boolean conversions
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: boolean conversions.
*/

const b = new Boolean(false);
console.log(b.toString(), b.valueOf(), Boolean(b));
/*
Expected Output:

false false true
*/
