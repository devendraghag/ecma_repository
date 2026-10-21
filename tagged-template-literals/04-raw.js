/*
Program: 04 — strings.raw
Difficulty: Medium
Feature: Tagged Template Literals
Concept: strings.raw
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function raw(strings) {
    return strings.raw[0];
}
console.log(raw`line\nnext`);

/*
Expected Output:

line\nnext
*/
