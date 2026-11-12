/*
Program: 01 - object prototype conversions
Difficulty: Easy
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: object prototype conversions
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: object prototype conversions.
*/

const x = {};
console.log(
    Object.prototype.valueOf.call(x) === x,
    Object.prototype.toLocaleString.call(x)
);
/*
Expected Output:

true [object Object]
*/
