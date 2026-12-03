/*
Program: 06 — renamed destructured property
Difficulty: Medium
Feature: Enhanced Function Parameters
Concept: renamed destructured property
What you will learn:
How to use Enhanced Function Parameters for this use case.
*/

function show({ name: userName }) {
    console.log(userName);
}
show({ name: "A" });

/*
Expected Output:

A
*/
