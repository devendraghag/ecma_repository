/*
Program: 04 - legacy trim and HTML wrappers
Difficulty: Medium
Feature: Legacy ECMAScript Compatibility Features
Edition: ES1–Annex B
Concept: legacy trim and HTML wrappers
What you will learn:
Keep non-recommended legacy APIs identifiable and explain their compatibility-only status with isolated examples. Focus: legacy trim and HTML wrappers.
*/

console.log(
    "  x  ".trimLeft() + "|" + "  x  ".trimRight(),
    "x".bold(),
    "x".italics()
);
/*
Expected Output:

x  |  x <b>x</b> <i>x</i>
*/
