/*
Program: 05 — merge objects
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Spread Operator
Concept: merge objects
What you will learn:
How to use Spread Operator for this specific use case.
*/

const merged = { ...{a:1}, ...{b:2} };
console.log(merged.a + merged.b);

/*
Expected Output:

3
*/
