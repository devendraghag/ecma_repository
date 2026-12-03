/*
Program: 08 — API-style nested response
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Nested Destructuring
Concept: API-style nested response
What you will learn:
How to use Nested Destructuring for this use case.
*/

const res={data:{orders:[{id:10,total:500}]}}; const {data:{orders:[{id,total}]}}=res; console.log(id,total);

/*
Expected Output:

10 500
*/
