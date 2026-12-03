/*
Program: 06 — later default uses earlier parameter
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Default Parameters
Concept: later default uses earlier parameter
What you will learn:
How to use Default Parameters for this specific use case.
*/

function total(price, tax = price * 0.18) { return price + tax; }
console.log(total(100));

/*
Expected Output:

118
*/
