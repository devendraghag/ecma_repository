/*
Program: 10 — order status workflow
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: let
Concept: order status workflow
What you will learn:
How to use let for this specific use case.
*/

const orderTotal = 2500;
let status = "CREATED";
let discount = 0;
if (orderTotal > 2000) discount = 200;
status = "CONFIRMED";
console.log(`${status}:${orderTotal - discount}`);

/*
Expected Output:

CONFIRMED:2300
*/
