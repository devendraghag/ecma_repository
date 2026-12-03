/*
Program: 05 — variable shadowing
Difficulty: Medium
Feature: let
Concept: variable shadowing
What you will learn:
How to use let for this specific use case.
*/

let role = "USER";
{
    let role = "ADMIN";
    console.log(role);
}
console.log(role);

/*
Expected Output:

ADMIN
USER
*/
