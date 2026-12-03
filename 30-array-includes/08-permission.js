/*
Program: 08 — permission check
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.includes()
Concept: permission check
What you will learn:
How to use Array.includes() for this specific use case.
*/

const permissions=["READ","WRITE"]; console.log(permissions.includes("DELETE")?"ALLOW":"DENY");

/*
Expected Output:

DENY
*/
