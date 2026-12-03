/*
Program: 05 — custom formatter
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Tagged Template Literals
Concept: custom formatter
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function money(strings,...values){return strings[0]+`₹${values[0].toFixed(2)}`+strings[1];} console.log(money`Total ${125}`);

/*
Expected Output:

Total ₹125.00
*/
