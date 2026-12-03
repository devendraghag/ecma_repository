/*
Program: 03 — override property
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object Spread
Concept: override property
What you will learn:
How to use Object Spread for this use case.
*/

const user={role:"USER"}; const updated={...user,role:"ADMIN"}; console.log(updated.role);

/*
Expected Output:

ADMIN
*/
