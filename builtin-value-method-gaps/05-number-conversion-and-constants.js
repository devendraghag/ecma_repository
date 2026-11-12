/*
Program: 05 - number conversion and constants
Difficulty: Medium
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: number conversion and constants
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: number conversion and constants.
*/

const n = new Number(12);
console.log(
    n.toString(),
    n.valueOf(),
    Number.MAX_VALUE > Number.MIN_VALUE,
    Number.isNaN(Number.NaN),
    Number.POSITIVE_INFINITY > Number.MAX_VALUE,
    Number.NEGATIVE_INFINITY < -Number.MAX_VALUE
);
/*
Expected Output:

12 12 true true true true
*/
