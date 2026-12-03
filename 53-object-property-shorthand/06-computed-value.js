/*
Program: 06 — shorthand with derived variable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object Property Shorthand
Concept: shorthand with derived variable
What you will learn:
How to use Object Property Shorthand for this use case.
*/

const price=100,tax=18,total=price+tax; const invoice={price,tax,total}; console.log(invoice.total);

/*
Expected Output:

118
*/
