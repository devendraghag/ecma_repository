/*
Program: 08 — function vs block scope
Difficulty: Hard
Feature: Block Scope
Concept: function vs block scope
What you will learn:
How to use Block Scope for this specific use case.
*/

function demo() {
    let functionValue = "function";
    {
        let blockValue = "block";
        console.log(functionValue, blockValue);
    }
}
demo();

/*
Expected Output:

function block
*/
