/*
Program: 08 — find state position
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.findIndex()
Concept: find state position
What you will learn:
How to use Array.findIndex() for this specific use case.
*/

const steps=["NEW","PAID","SHIPPED"]; console.log(steps.findIndex(s=>s==="SHIPPED"));

/*
Expected Output:

2
*/
