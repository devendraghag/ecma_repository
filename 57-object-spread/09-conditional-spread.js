/*
Program: 09 — conditional property spread
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object Spread
Concept: conditional property spread
What you will learn:
How to use Object Spread for this use case.
*/

const admin=true; const user={name:"A",...(admin?{role:"ADMIN"}:{})}; console.log(user.role);

/*
Expected Output:

ADMIN
*/
