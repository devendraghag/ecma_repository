/*
Program: 03 — separate branch scopes
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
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
