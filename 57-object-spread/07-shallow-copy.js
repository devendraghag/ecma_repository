/*
Program: 07 — shallow copy caveat
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Object Spread
Concept: shallow copy caveat
What you will learn:
How to use Object Spread for this use case.
*/

const a={nested:{x:1}}; const b={...a}; b.nested.x=9; console.log(a.nested.x);

/*
Expected Output:

9
*/
