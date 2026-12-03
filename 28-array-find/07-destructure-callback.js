/*
Program: 07 — predicate on object properties
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Array.find()
Concept: predicate on object properties
What you will learn:
How to use Array.find() for this specific use case.
*/

const orders=[{id:1,total:100},{id:2,total:600}]; console.log(orders.find(({total})=>total>500).id);

/*
Expected Output:

2
*/
