/*
Program: 05 — renamed parameter property
Difficulty: Medium
Feature: Parameter Destructuring
Concept: renamed parameter property
What you will learn:
How to use Parameter Destructuring for this use case.
*/

function show({ name: userName }) {
    console.log(userName);
}
show({ name: "A" });

/*
Expected Output:

A
*/
