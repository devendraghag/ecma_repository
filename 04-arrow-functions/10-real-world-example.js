/*
Program: 10 — data processing pipeline
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Arrow Functions
Concept: data processing pipeline
What you will learn:
How to use Arrow Functions for this specific use case.
*/

const orders = [{ total: 100, paid: true }, { total: 50, paid: false }, { total: 200, paid: true }];
const revenue = orders.filter(o => o.paid).map(o => o.total).reduce((a, b) => a + b, 0);
console.log(revenue);

/*
Expected Output:

300
*/
