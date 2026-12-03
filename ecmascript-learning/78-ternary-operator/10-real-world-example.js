/*
Program: 10 — business status calculation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Ternary Operator
Concept: business status calculation
What you will learn:
How to use Ternary Operator for this use case.
*/

const order={paid:true,stock:true}; const status=!order.stock?"BACKORDER":order.paid?"READY_TO_SHIP":"AWAITING_PAYMENT"; console.log(status);

/*
Expected Output:

READY_TO_SHIP
*/
