/*
Program: 06 - Definition scope versus call site
Difficulty: Medium
Feature: Lexical Scope
Concept: Definition scope versus call site
What you will learn:
Lexical lookup follows where a function is defined, not the local variables of its caller.
*/

const label = "definition scope";
function readLabel() {
    return label;
}
function callReader() {
    const label = "caller scope";
    console.log(label);
    console.log(readLabel());
}
callReader();

/*
Expected Output:

caller scope
definition scope
*/
