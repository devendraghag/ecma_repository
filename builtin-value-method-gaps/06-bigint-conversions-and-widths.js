/*
Program: 06 - bigint conversions and widths
Difficulty: Medium
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: bigint conversions and widths
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: bigint conversions and widths.
*/

const n = Object(12n);
console.log(
    n.toString(),
    n.valueOf(),
    BigInt.asIntN(8, 130n),
    BigInt.asUintN(8, -1n)
);
/*
Expected Output:

12 12 -126 255
*/
