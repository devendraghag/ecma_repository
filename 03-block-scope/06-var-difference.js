/*
Program: 06 — var ignores block scope
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Block Scope
Concept: var ignores block scope
What you will learn:
How to use Block Scope for this specific use case.
*/

if (true) {
    var legacy = "visible";
}
console.log(legacy);

/*
Expected Output:

visible
*/
