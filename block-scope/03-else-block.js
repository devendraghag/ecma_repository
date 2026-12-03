/*
Program: 03 — separate branch scopes
Difficulty: Easy
Feature: Block Scope
Concept: separate branch scopes
What you will learn:
How to use Block Scope for this specific use case.
*/

const active = false;
if (active) {
    let state = "active";
    console.log(state);
} else {
    let state = "inactive";
    console.log(state);
}

/*
Expected Output:

inactive
*/
