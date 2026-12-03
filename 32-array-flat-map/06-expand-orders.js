/*
Program: 06 — expand order items
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.flatMap()
Concept: expand order items
What you will learn:
How to use Array.flatMap() for this use case.
*/

const orders=[{items:["A","B"]},{items:["C"]}]; console.log(orders.flatMap(o=>o.items).join(","));

/*
Expected Output:

A,B,C
*/
