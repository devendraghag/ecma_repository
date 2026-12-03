/*
Program: 09 — conditional spread
Difficulty: Hard
Feature: Array Spread
Concept: conditional spread
What you will learn:
How to use Array Spread for this use case.
*/

const admin = true;
const perms = ["READ", ...(admin ? ["WRITE", "DELETE"] : [])];
console.log(perms.join(","));

/*
Expected Output:

READ,WRITE,DELETE
*/
