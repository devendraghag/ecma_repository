/*
Program: 06 — override order
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Spread Operator
Concept: override order
What you will learn:
How to use Spread Operator for this specific use case.
*/

const user = { name:"A", role:"USER" };
const updated = { ...user, role:"ADMIN" };
console.log(updated.role);

/*
Expected Output:

ADMIN
*/
