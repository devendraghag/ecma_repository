/*
Program: 06 — shallow copy caveat
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object.assign()
Concept: shallow copy caveat
What you will learn:
How to use Object.assign() for this specific use case.
*/

const source={nested:{x:1}}; const copy=Object.assign({},source); copy.nested.x=9; console.log(source.nested.x);

/*
Expected Output:

9
*/
