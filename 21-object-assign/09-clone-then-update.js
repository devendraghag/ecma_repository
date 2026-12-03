/*
Program: 09 — copy then update
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object.assign()
Concept: copy then update
What you will learn:
How to use Object.assign() for this specific use case.
*/

const user={name:"A",role:"USER"}; const updated=Object.assign({},user,{role:"ADMIN"}); console.log(user.role,updated.role);

/*
Expected Output:

USER ADMIN
*/
