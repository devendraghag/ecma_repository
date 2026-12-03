/*
Program: 10 — conditional session update
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Logical AND Assignment &&=
Concept: conditional session update
What you will learn:
How to use Logical AND Assignment &&= for this use case.
*/

const session={authenticated:true}; session.authenticated &&= "ACTIVE"; console.log(session.authenticated);

/*
Expected Output:

ACTIVE
*/
