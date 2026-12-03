/*
Program: 08 — explicit nested copy
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object Spread
Concept: explicit nested copy
What you will learn:
How to use Object Spread for this use case.
*/

const state={user:{name:"A",role:"USER"}}; const next={...state,user:{...state.user,role:"ADMIN"}}; console.log(state.user.role,next.user.role);

/*
Expected Output:

USER ADMIN
*/
