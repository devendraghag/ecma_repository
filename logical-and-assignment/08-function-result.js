/*
Program: 08 — assign based on truthy state
Difficulty: Hard
Feature: Logical AND Assignment &&=
Concept: assign based on truthy state
What you will learn:
How to use Logical AND Assignment &&= for this use case.
*/

let token = "abc";
token &&= token.toUpperCase();
console.log(token);

/*
Expected Output:

ABC
*/
