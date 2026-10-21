/*
Program: 03 — default destructured property
Difficulty: Easy
Feature: Parameter Destructuring
Concept: default destructured property
What you will learn:
How to use Parameter Destructuring for this use case.
*/

function show({ role = "USER" }) {
    console.log(role);
}
show({});

/*
Expected Output:

USER
*/
