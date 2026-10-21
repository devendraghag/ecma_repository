/*
Program: 04 — safe default object
Difficulty: Medium
Feature: Parameter Destructuring
Concept: safe default object
What you will learn:
How to use Parameter Destructuring for this use case.
*/

function connect({ host = "localhost" } = {}) {
    console.log(host);
}
connect();

/*
Expected Output:

localhost
*/
