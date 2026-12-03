/*
Program: 10 — process orders
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: for...of
Concept: process orders
What you will learn:
How to use for...of for this specific use case.
*/

const orders=[{id:1,total:100},{id:2,total:200}];
let total=0;
for(const order of orders) total+=order.total;
console.log(total);

/*
Expected Output:

300
*/
