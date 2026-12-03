/*
Program: 10 — scoped transaction variables
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Block Scope
Concept: scoped transaction variables
What you will learn:
How to use Block Scope for this specific use case.
*/

const amount = 500;
let result = "pending";
if (amount <= 1000) {
    const fee = 10;
    result = `approved:${amount + fee}`;
}
console.log(result);

/*
Expected Output:

approved:510
*/
