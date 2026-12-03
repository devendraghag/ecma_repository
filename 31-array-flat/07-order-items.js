/*
Program: 07 — flatten nested order items
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Array.flat()
Concept: flatten nested order items
What you will learn:
How to use Array.flat() for this specific use case.
*/

const orders=[{items:["A","B"]},{items:["C"]}]; console.log(orders.map(o=>o.items).flat().join(","));

/*
Expected Output:

A,B,C
*/
