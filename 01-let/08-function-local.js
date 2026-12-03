/*
Program: 08 — function-local let
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: let
Concept: function-local let
What you will learn:
How to use let for this specific use case.
*/

function calculateTotal(price, tax) {
    let total = price + tax;
    return total;
}
console.log(calculateTotal(100, 18));

/*
Expected Output:

118
*/
