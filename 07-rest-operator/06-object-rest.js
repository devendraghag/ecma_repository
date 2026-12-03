/*
Program: 06 — object rest
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Rest Operator
Concept: object rest
What you will learn:
How to use Rest Operator for this specific use case.
*/

const user = { id:1, name:"A", role:"ADMIN" };
const { id, ...details } = user;
console.log(id, details.name, details.role);

/*
Expected Output:

1 A ADMIN
*/
