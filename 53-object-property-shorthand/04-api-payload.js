/*
Program: 04 — payload creation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object Property Shorthand
Concept: payload creation
What you will learn:
How to use Object Property Shorthand for this use case.
*/

const username="dev",role="ADMIN"; const payload={username,role}; console.log(JSON.stringify(payload));

/*
Expected Output:

{"username":"dev","role":"ADMIN"}
*/
