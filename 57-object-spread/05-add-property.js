/*
Program: 05 — add new property
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object Spread
Concept: add new property
What you will learn:
How to use Object Spread for this use case.
*/

const user={name:"A"}; const updated={...user,active:true}; console.log(updated.active);

/*
Expected Output:

true
*/
