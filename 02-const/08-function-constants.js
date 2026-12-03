/*
Program: 08 — local constants
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: const
Concept: local constants
What you will learn:
How to use const for this specific use case.
*/

function invoice(price, taxRate) {
    const tax = price * taxRate;
    const total = price + tax;
    return total;
}
console.log(invoice(100, 0.18));

/*
Expected Output:

118
*/
