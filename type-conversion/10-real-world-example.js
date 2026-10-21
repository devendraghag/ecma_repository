/*
Program: 10 - validated input
Difficulty: Real-world / Interview
Feature: Type Conversion
Edition: ES1+
Concept: validated input
What you will learn:
Compare explicit conversion and implicit operator coercion. Focus: validated input.
*/

const value = Number("250");
console.log(Number.isFinite(value) ? value * 2 : "INVALID");
/*
Expected Output:

500
*/
