/*
Program: 03 — array inside object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Nested Destructuring
Concept: array inside object
What you will learn:
How to use Nested Destructuring for this use case.
*/

const data={items:["A","B"]}; const {items:[first]}=data; console.log(first);

/*
Expected Output:

A
*/
