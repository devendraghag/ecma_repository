/*
Program: 03 — AggregateError when all reject
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.any()
Concept: AggregateError when all reject
What you will learn:
How to use Promise.any() for this use case.
*/

Promise.any([Promise.reject("a"),Promise.reject("b")]).catch(e=>console.log(e instanceof AggregateError));

/*
Expected Output:

true
*/
