/*
Program: 01 — copy object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object.assign()
Concept: copy object
What you will learn:
How to use Object.assign() for this specific use case.
*/

const copy=Object.assign({}, {a:1,b:2}); console.log(copy.a+copy.b);

/*
Expected Output:

3
*/
